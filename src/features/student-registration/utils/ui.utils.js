export function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function stepStatus(stepId, currentStep) {
  if (stepId < currentStep) return 'complete';
  if (stepId === currentStep) return 'current';
  return 'upcoming';
}

export function getProgressWidth(currentStep, totalSteps) {
  if (totalSteps <= 1) return '0%';
  return `${((currentStep - 1) / (totalSteps - 1)) * 100}%`;
}
