const ErrorState = ({ message = "Something went wrong.", onRetry }) => {
  return (
    <div
      role="alert"
      className="space-y-4 rounded-xl border border-red-500/30 bg-red-500/5 p-8 text-center"
    >
      <h2 className="text-xl font-semibold text-red-400">
        Something went wrong
      </h2>

      <p className="text-slate-400">{message}</p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-lg bg-blue-600 px-5 py-3 hover:bg-blue-700"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorState;
