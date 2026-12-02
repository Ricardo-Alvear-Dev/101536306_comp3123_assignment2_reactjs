export const getErrorMessage = (error) => {
  const data = error?.response?.data;

  if (typeof data === "string") {
    return data;
  }

  return (
    data?.message ||
    data?.error_message ||
    error?.message ||
    "Something went wrong. Please try again."
  );
};
