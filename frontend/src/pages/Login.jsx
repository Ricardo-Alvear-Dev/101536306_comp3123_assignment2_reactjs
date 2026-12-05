import { useMutation } from "@tanstack/react-query";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { loginUser } from "../api/user.api";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../utils/getErrorMessage";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const previousLocation = location.state?.from;

  const destination = previousLocation?.pathname?.startsWith("/employees")
    ? previousLocation.pathname + (previousLocation.search ?? "")
    : "/employees";

  const mutation = useMutation({
    mutationFn: loginUser,

    onSuccess: (data) => {
      login(data);

      toast.success("Successfully logged in");

      navigate(destination, {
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
