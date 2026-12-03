import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { signupUser } from "../api/user.api";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../utils/getErrorMessage";

const Signup = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const mutation = useMutation({
    mutationFn: signupUser,

    onSuccess: (data) => {
      login(data);

      toast.success("Account created successfully");

      navigate("/employees", {
        replace: true,
      });
    },

    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  return (
    <AuthForm
      mode="signup"
      onSubmit={(data) => mutation.mutate(data)}
      isPending={mutation.isPending}
      error={mutation.isError ? getErrorMessage(mutation.error) : null}
    />
  );
};

export default Signup;
