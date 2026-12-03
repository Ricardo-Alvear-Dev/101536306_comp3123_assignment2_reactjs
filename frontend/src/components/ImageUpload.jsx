import { useEffect, useRef, useState } from "react";
import { validateImage } from "../utils/validateImage";
import { getImageUrl } from "../utils/formatters";

const ImageUpload = ({
  file,
  onChange,
  existingImage,
  disabled,
  error,
  onError,
}) => {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }

    const objectUrl = URL.createObjectURL(file);

    setPreview(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  const handleChange = (event) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    const validationError = validateImage(selectedFile);

    if (validationError) {
      onError(validationError);
      onChange(null);
      event.target.value = "";
      return;
    }

    onError(null);
    onChange(selectedFile);
  };

  const removeSelection = () => {
    onChange(null);
    onError(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const imageUrl = preview || getImageUrl(existingImage);

  return (
    <div className="space-y-4">
      <label htmlFor="employeeImage" className="block font-medium">
        Profile Picture
      </label>

      <div className="flex flex-wrap items-center gap-5">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt="Employee profile preview"
            className="h-28 w-28 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-slate-700 text-sm text-slate-300">
            No Image
          </div>
        )}

        <div className="flex-1 space-y-3">
          <input
            ref={inputRef}
            id="employeeImage"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleChange}
            disabled={disabled}
            aria-invalid={Boolean(error)}
            aria-describedby="imageRequirements"
            className="block w-full text-sm text-slate-300 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-white"
          />

          <p id="imageRequirements" className="text-sm text-slate-400">
            JPEG, PNG or WebP. Maximum size: 2 MiB.
          </p>

          {file && (
            <p className="break-all text-sm text-slate-300">{file.name}</p>
          )}

          {(file || error) && (
            <button
              type="button"
              onClick={removeSelection}
              disabled={disabled}
              className="text-sm text-red-400 hover:underline"
            >
              Clear Selection
            </button>
          )}

          {error && (
            <p role="alert" className="text-sm text-red-400">
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageUpload;
