// Комментарии правого столбца для вопросов да/нет, на которые в опроснике нет ответа.
// Пустой ответ на такой вопрос движок считает «нет», поэтому зависящие от него поля
// показываются по умолчанию — это и объясняют сообщения ниже.
const requiredYesNoQuestions = new Map([
  [9, 'rblUS_IMMED_RELATIVE_IND'],
  [14, 'rblCOUNTRIES_VISITED_IND'],
]);

export function yesNoComments(rows, contexts, add) {
  for (const [rank, items] of rows) {
    const context = contexts.get(rank);
    if (!context?.yesNo) continue;
    for (const [control, item] of items) {
      if (item.match.binding.mode === 'security-answer') continue;
      if (context.yesNo(control) && ceacEmpty(item.value)) {
        add(rank, control, 'Ответа в опроснике нет — в DS-160 нужно выбрать Yes или No.',
          requiredYesNoQuestions.get(rank) === control);
      }
      const when = item.rule?.when;
      if (!when) continue;
      const assumed = [];
      const shown = when({ ...context, get: (name) => {
        const answer = context.get(name);
        if (!answer && context.yesNo(name)) assumed.push(name);
        return answer;
      } }, control) === true;
      if (!shown || !assumed.length) continue;
      const questions = [...new Set(assumed.map((name) => ceacRule(rank, name)?.label || name))];
      add(rank, control, 'Показано по умолчанию «нет»: не заполнен ответ «' + questions.join(' / ') + '».');
    }
  }
}
