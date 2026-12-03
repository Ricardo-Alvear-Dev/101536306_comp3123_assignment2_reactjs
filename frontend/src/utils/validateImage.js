const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

const MAX_FILE_SIZE = 2 * 1024 * 1024;

export const validateImage = (file) => {
  if (!file) return null;

  if (!ALLOWED_TYPES.includes(file.type)) {
    return "Only JPEG, PNG and WebP images are allowed.";
  }

  if (file.size > MAX_FILE_SIZE) {
    return "Image must not exceed 2 MiB.";
  }

  if (file.size === 0) {
    return "The selected image is empty.";
  }

  return null;
};
