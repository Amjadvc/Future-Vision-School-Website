import { useMutation } from '@tanstack/react-query';
import { submitStudentRequest as submitStudentRequestApi } from '../api/submitStudentRequest';

export function useSubmitStudentRequestMutation() {
  const {
    mutate: submitStudentRequest,
    mutateAsync: submitStudentRequestAsync,
    isPending: isSubmittingStudentRequest,
    error,
    reset,
  } = useMutation({
    mutationFn: submitStudentRequestApi,
  });

  return {
    submitStudentRequest,
    submitStudentRequestAsync,
    isSubmittingStudentRequest,
    error,
    reset,
  };
}
