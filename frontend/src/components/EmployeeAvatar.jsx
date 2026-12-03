import { useState } from "react";
import { getImageUrl } from "../utils/formatters";

const EmployeeAvatar = ({ employee }) => {
  const imageUrl = getImageUrl(employee.profile_picture);
  const [failedUrl, setFailedUrl] = useState(null);

  if (imageUrl && failedUrl !== imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={`${employee.first_name} ${employee.last_name}`}
        onError={() => setFailedUrl(imageUrl)}
        className="h-14 w-14 rounded-full object-cover"
      />
    );
  }

  return (
    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-700 font-semibold text-white">
      {employee.first_name?.[0]?.toUpperCase()}
      {employee.last_name?.[0]?.toUpperCase()}
    </div>
  );
};

export default EmployeeAvatar;
