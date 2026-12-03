const Loading = ({ message = "Loading..." }) => {
  return (
    <div
      role="status"
      className="flex flex-col items-center justify-center gap-4 py-16"
    >
      <div
        aria-hidden="true"
        className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-blue-500"
      />

      <p className="text-slate-400">{message}</p>
    </div>
  );
};

export default Loading;
