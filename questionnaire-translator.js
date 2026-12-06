// Локальный перевод русского текста через Translator API браузера.
const mapTranslatorOptions = { sourceLanguage: 'ru', targetLanguage: 'en' };
const mapTranslationJobs = new Map();
let mapTranslationAvailability;
let mapTranslationProbe;
let mapTranslationPreparation;
let mapTranslator;
let mapTranslationQueue = Promise.resolve();

async function runMapTranslationStep(operation, timeout, message) {
  const controller = new AbortController();
  let timer;
  let extendDeadline;
  const deadline = new Promise((_, reject) => {
    extendDeadline = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const error = new Error(message);
        reject(error);
        controller.abort(error);
      }, timeout);
    };
    extendDeadline();
  });
  try {
    return await Promise.race([deadline, operation(controller.signal, extendDeadline)]);
  } finally {
    clearTimeout(timer);
  }
}

function probeMapTranslator() {
  if (mapTranslationProbe) return mapTranslationProbe;
  const api = globalThis.Translator;
  mapTranslationProbe = runMapTranslationStep(
    () => api ? api.availability(mapTranslatorOptions) : 'unavailable',
    10000, 'Chrome не ответил при проверке переводчика.',
  ).then((status) => { mapTranslationAvailability = status; }, () => {
    mapTranslationAvailability = 'check-failed';
    mapTranslationProbe = null;
  });
  return mapTranslationProbe;
}

function refreshMapTranslationJobs() {
  mapTranslationJobs.forEach((job) => job.refresh());
}

function getMapTranslator() {
  if (mapTranslator) return Promise.resolve(mapTranslator);
  if (mapTranslationPreparation) return mapTranslationPreparation.promise;
  const preparation = {
    message: mapTranslationAvailability === 'available' ? 'Запускаю переводчик…' : 'Загружаю языковой пакет…',
    progress: -1,
  };
  mapTranslationPreparation = preparation;
  preparation.promise = runMapTranslationStep((signal, extendDeadline) => globalThis.Translator.create({
    ...mapTranslatorOptions,
    signal,
    monitor(monitor) {
      monitor.addEventListener('downloadprogress', ({ loaded }) => {
        if (signal.aborted || mapTranslationPreparation !== preparation || loaded <= preparation.progress) return;
        preparation.progress = loaded;
        extendDeadline();
        const message = loaded >= 1 ? 'Запускаю переводчик…' : `Загружаю языковой пакет… ${Math.floor(loaded * 100)}%`;
        if (message === preparation.message) return;
        preparation.message = message;
        refreshMapTranslationJobs();
      });
    },
  }), 60000, 'Языковой пакет не ответил за 60 секунд.')
    .then((engine) => {
      mapTranslator = engine;
      mapTranslationAvailability = 'available';
      return engine;
    }, (error) => {
      if (error.name === 'NotAllowedError') mapTranslationAvailability = 'downloadable';
      throw new Error(error.name === 'Error' ? error.message : 'Chrome не смог запустить переводчик.');
    }).finally(() => {
      mapTranslationPreparation = null;
      refreshMapTranslationJobs();
    });
  return preparation.promise;
}

async function translateQuestionnaireText(engine, job, signal) {
  if (!job.protectQuotedNames) return engine.translate(job.source, { signal });
  const parts = job.source.split(questionnaireQuotedName);
  for (let index = 0; index < parts.length; index += 2) {
    if (/[а-яё]/iu.test(parts[index])) parts[index] = await engine.translate(parts[index].trim(), { signal });
  }
  return parts.map((part) => part.trim()).filter(Boolean).join(' ');
}

function startMapTranslation(job, state) {
  if (job.started) return;
  job.started = true;
  const stillCurrent = () => mapTranslationJobs.get(job.key) === job
    && (state.questionnaireRevision || '') === job.revision;
  getMapTranslator().then((engine) => {
    const translation = mapTranslationQueue.then(() => {
      if (!stillCurrent()) return '';
      job.translating = true;
      job.refresh();
      return runMapTranslationStep(
        (signal) => translateQuestionnaireText(engine, job, signal), 25000, 'Перевод занял больше 25 секунд.',
      );
    });
    mapTranslationQueue = translation.catch(() => {});
    return translation;
  }).then((result) => {
    if (!stillCurrent()) return;
    const text = result.trim();
    if (!text || /[а-яё]/i.test(text)) throw new Error('Перевод остался неполным.');
    const cached = { revision: job.revision, source: job.source, text };
    state[job.key] = cached;
    mapTranslationJobs.delete(job.key);
  }).catch((error) => {
    if (stillCurrent()) job.error = error.message || 'Перевод не удался.';
  }).finally(() => {
    job.translating = false;
    if (stillCurrent() || !mapTranslationJobs.has(job.key)) job.refresh();
  });
}

function showMapTranslation(cell, request, state, refresh) {
  if (!mapTranslationAvailability) {
    cell.textContent = 'Проверяю переводчик…';
    probeMapTranslator().then(refresh);
    return;
  }
  if (mapTranslationAvailability === 'unavailable') {
    cell.textContent = 'Перевод недоступен';
    return;
  }
  if (mapTranslationAvailability === 'check-failed') {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Повторить проверку';
    button.onclick = () => {
      mapTranslationAvailability = undefined;
      refresh();
    };
    cell.replaceChildren('Chrome не ответил. ', button);
    return;
  }
  let job = mapTranslationJobs.get(request.key);
  if (!job || job.revision !== request.revision || job.source !== request.source) {
    clearTimeout(job?.timer);
    job = { ...request };
    mapTranslationJobs.set(job.key, job);
  }
  job.refresh = refresh;
  if (mapTranslationPreparation) {
    cell.textContent = mapTranslationPreparation.message;
    return;
  }
  if (job.started && !job.error) {
    cell.textContent = job.translating ? 'Перевожу текст…' : 'Ожидает перевода…';
    return;
  }
  if (mapTranslationAvailability === 'available' && !job.error) {
    if (!job.timer) job.timer = setTimeout(() => {
      if (mapTranslationJobs.get(job.key) === job && (state.questionnaireRevision || '') === job.revision) {
        startMapTranslation(job, state);
      }
    }, 300);
    cell.textContent = 'Ожидает перевода…';
    return;
  }
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = job.error ? 'Повторить перевод' : 'Перевести';
  button.onclick = () => {
    job.error = '';
    job.started = false;
    startMapTranslation(job, state);
    refreshMapTranslationJobs();
  };
  cell.replaceChildren(...(job.error ? [job.error + ' ', button] : [button]));
}
