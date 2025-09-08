import {signup} from '../lib/api.js'
import { useMutation, useQueryClient } from "@tanstack/react-query";

const useSignUp = () => {
const queryClient = useQueryClient();
  const {
    mutate: signupMutation,
    isPending,
    error,
  } = useMutation({
    mutationFn: signup,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["authUser"] }),
    // onError
  });
  return { isPending, error, signupMutation };
}

export default useSignUp;