import { useMutation } from '@tanstack/react-query';
import { submitContactForm as submitContactFormApi } from '../api/submitContactForm';

export function useSubmitContactFormMutation() {
  const {
    mutate: submitContactForm,
    mutateAsync: submitContactFormAsync,
    isPending: isSubmittingContactForm,
    error,
    reset,
  } = useMutation({
    mutationFn: submitContactFormApi,
  });

  return {
    submitContactForm,
    submitContactFormAsync,
    isSubmittingContactForm,
    error,
    reset,
  };
}
