import { useState } from "react";
import { Link } from "react-router-dom";
import { loginSchema, signupSchema } from "../schemas/user.schema";

const AuthForm = ({ mode, onSubmit, isPending, error }) => {
  const isSignup = mode === "signup";

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: undefined,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const schema = isSignup ? signupSchema : loginSchema;
    const result = schema.safeParse(formData);

    if (!result.success) {
      const validationErrors = {};

      result.error.issues.forEach((issue) => {
        validationErrors[issue.path[0]] = issue.message;
      });

      setErrors(validationErrors);
      return;
    }

    setErrors({});

    onSubmit({
      email: result.data.email,
      password: result.data.password,
    });
  };

  const inputStyle =
    "w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500";

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-6 text-white">
      <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-800 p-8 shadow-xl">
        <h1 className="mb-2 text-3xl font-bold">
          {isSignup ? "Create Account" : "Welcome Back"}
        </h1>

        <p className="mb-8 text-slate-400">
          {isSignup
            ? "Create your employee management account."
            : "Sign in to manage your employees."}
        </p>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <label htmlFor="email" className="mb-2 block font-medium">
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              disabled={isPending}
              aria-invalid={Boolean(errors.email)}
              className={inputStyle}
            />

            {errors.email && (
              <p className="mt-1 text-sm text-red-400">{errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block font-medium">
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              autoComplete={isSignup ? "new-password" : "current-password"}
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              disabled={isPending}
              aria-invalid={Boolean(errors.password)}
              className={inputStyle}
            />

            {errors.password && (
              <p className="mt-1 text-sm text-red-400">{errors.password}</p>
            )}
          </div>

          {isSignup && (
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block font-medium"
              >
                Confirm Password
              </label>

              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                disabled={isPending}
                aria-invalid={Boolean(errors.confirmPassword)}
                className={inputStyle}
              />

              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-400">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending
              ? isSignup
                ? "Creating account..."
                : "Signing in..."
              : isSignup
                ? "Create Account"
                : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          {isSignup ? "Already have an account? " : "Don't have an account? "}

          <Link
            to={isSignup ? "/login" : "/signup"}
            className="font-medium text-blue-400 hover:underline"
          >
            {isSignup ? "Login" : "Sign Up"}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AuthForm;
