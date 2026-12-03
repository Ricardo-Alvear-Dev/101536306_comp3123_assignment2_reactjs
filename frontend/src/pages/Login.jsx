import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/user.api";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../utils/getErrorMessage";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const mutation = useMutation({
    mutationFn: loginUser,

    onSuccess: (data) => {
      login(data);

      toast.success("Successfully logged in");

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
      mode="login"
      onSubmit={(data) => mutation.mutate(data)}
      isPending={mutation.isPending}
      error={mutation.isError ? getErrorMessage(mutation.error) : null}
    />
  );
};

export default Login;
