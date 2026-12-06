// Дополнительные зависимости из снимков CEAC. Остальные условия берутся из карты полей.
const additionalVisibility = {
  1: [
    [/^tbxAPP_TelecodeGIVEN_NAME$/, ceacWhen('rblTelecodeQuestion')],
    [/^tbxOtherMaritalStatus$/, ceacWhen('ddlAPP_MARITAL_STATUS', 'O')],
  ],
  2: [
    [/^dtlOTHER_NATL\/ctl\d+\/rblOTHER_PPT_IND$/, ceacAll(ceacWhen('rblAPP_OTH_NATL_IND'), ceacRepeat())],
    [/^dtlOTHER_NATL\/ctl\d+\/tbxOTHER_PPT_NUM$/, (context, control) => ceacAll(
      ceacWhen('rblAPP_OTH_NATL_IND'), ceacRepeat(), ceacWhen(control.replace(/tbxOTHER_PPT_NUM$/, 'rblOTHER_PPT_IND')),
    )(context, control)],
    [/^dtlOthPermResCntry\//, ceacAll(ceacWhen('rblPermResOtherCntryInd'), ceacRepeat())],
  ],
  3: [
    [/\/ddlOtherPurpose$/, (context, control) => {
      const visaClass = context.get(control.replace(/ddlOtherPurpose$/, 'ddlPurposeOfTrip'));
      return visaClass ? true : undefined;
    }],
    [/^rblPayerAddrSameAsInd$/, personPayer],
  ],
  5: [
    [/^rblPREV_US_DRIVER_LIC_IND$/, ceacWhen('rblPREV_US_TRAVEL_IND')],
    [/^dtlUS_DRIVER_LICENSE\//, ceacAll(ceacWhen('rblPREV_US_TRAVEL_IND'), ceacWhen('rblPREV_US_DRIVER_LIC_IND'), ceacRepeat())],
    [/^rblPREV_VISA_(?:SAME_TYPE|SAME_CNTRY|TEN_PRINT|LOST|CANCELLED)_IND$/, previousVisa],
  ],
  7: [
    [/^tbxPptOtherExpl$/, ceacWhen('ddlPPT_TYPE', 'T')],
    [/^dtlLostPPT\//, ceacAll(ceacWhen('rblLOST_PPT_IND'), ceacRepeat())],
  ],
  10: [
    [/./, ({ marital }) => {
      if (marital === 'MARRIED') return true;
      if (['DIVORCED', 'SINGLE', 'WIDOWED'].includes(marital)) return false;
      return undefined;
    }],
  ],
  12: [
    [/^tbxCURR_MONTHLY_SALARY$/, activeOccupation],
  ],
  13: [
    [/^dtlPrevEmpl\//, historyVisibility('rblPreviouslyEmployed', previousWork)],
    [/^dtlPrevEduc\//, historyVisibility('rblOtherEduc', previousSchool)],
  ],
  15: [
    [/^dtlStudentAddPOC\//, ceacForVisa('F1')],
  ],
};

function historyVisibility(controller, hasRecord) {
  return (context, control) => {
    const answer = context.get(controller);
    if (answer === 'N') return false;
    if (hasRecord(context, control)) return true;
    return answer === 'Y' ? ceacRepeat()(context, control) : undefined;
  };
}

export function ceacVisibilityRule(rank, control, requirement) {
  return additionalVisibility[rank]?.find(([pattern]) => pattern.test(control))?.[1] ?? requirement?.when;
}

export function ceacSectionChoices(personal, fields, trip, state) {
  const maritalField = fields?.get('ddlAPP_MARITAL_STATUS');
  const maritalCode = personal.get('ddlAPP_MARITAL_STATUS');
  const maritalEdited = maritalField && Object.hasOwn(state, adjustmentKey(maritalField));
  const marital = maritalCode ? maritalField?.options.find((option) => option.value === maritalCode)?.label
    : maritalEdited ? '' : personal.marital;
  const visaClass = trip.get(i20TripPrefix + 'ddlPurposeOfTrip');
  const visaType = trip.get(i20TripPrefix + 'ddlOtherPurpose');
  const visaEdited = Object.hasOwn(state, 'ds160-adjustment:' + i20TravelPath + '|' + i20TripPrefix + 'ddlOtherPurpose');
  const visa = questionnaireVisaKind(visaType) || (visaEdited ? '' : trip.visa);
  if (!visaClass || visa.startsWith(visaClass)) return { marital, visa };
  return { marital, visa: visaClass === 'F' ? '' : visaClass };
}

export const visibilityControllers = new Set(['rblPreviouslyEmployed', 'rblOtherEduc', 'rblAddSocial']);
