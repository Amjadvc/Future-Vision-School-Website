import { useMutation } from '@tanstack/react-query';
import { registerStudent as registerStudentApi } from '../api/registerStudent';

export function useRegisterStudentMutation() {
  const {
    mutate: registerStudent,
    mutateAsync: registerStudentAsync,
    isPending: isRegisteringStudent,
    error,
    reset,
  } = useMutation({
    mutationFn: registerStudentApi,
  });

  return {
    registerStudent,
    registerStudentAsync,
    isRegisteringStudent,
    error,
    reset,
  };
}
