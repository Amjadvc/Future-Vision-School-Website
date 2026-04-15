export async function validateRegistrationStep({
  currentStep,
  verifyAuthView,
  trigger,
  getValues,
  VERIFY_AUTH_VIEWS,
}) {
  if (currentStep === 1) {
    return trigger([
      'level',
      'grade',
      'first_name',
      'last_name',
      'birth_date',
      'gender',
    ]);
  }

  if (currentStep === 2) {
    return trigger(['father_name', 'mother_name', 'address', 'phoneNumber']);
  }

  if (currentStep === 3) {
    const values = getValues();

    const fields = ['birth_certificate', 'family_book', 'student_photo'];

    const requiresLastClassCertification =
      values.level === 'Elementary' &&
      ['Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6'].includes(
        values.grade,
      );

    if (requiresLastClassCertification) {
      fields.push('last_class_certification');
    }

    return trigger(fields);
  }

  if (currentStep === 4) {
    if (verifyAuthView === VERIFY_AUTH_VIEWS.EMAIL) {
      return trigger(['email']);
    }

    if (verifyAuthView === VERIFY_AUTH_VIEWS.OTP) {
      return trigger(['otpCode']);
    }
  }

  return true;
}
