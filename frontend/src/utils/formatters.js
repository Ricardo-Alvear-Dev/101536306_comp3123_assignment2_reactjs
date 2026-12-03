export const formatSalary = (salary) => {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
  }).format(salary);
};

export const formatDate = (date) => {
  if (!date) return "N/A";

  return new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
};

export const formatInputDate = (date) => {
  return date ? date.slice(0, 10) : "";
};

export const getImageUrl = (imagePath) => {
  if (!imagePath) return null;

  const baseURL = new URL(import.meta.env.VITE_API_URL);

  return new URL(imagePath, baseURL.origin).href;
};
