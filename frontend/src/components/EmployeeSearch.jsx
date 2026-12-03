const EmployeeSearch = ({
  department,
  position,
  onDepartmentChange,
  onPositionChange,
  onClear,
  isFetching,
}) => {
  const inputStyle =
    "w-full rounded-lg border border-slate-600 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500";

  return (
    <div className="space-y-4 rounded-xl border border-slate-700 bg-slate-900 p-5">
      <h2 className="text-lg font-semibold">Search Employees</h2>

      <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-3">
        <div>
          <label htmlFor="searchDepartment" className="mb-2 block">
            Department
          </label>

          <input
            id="searchDepartment"
            type="search"
            placeholder="Search department"
            value={department}
            onChange={(event) => onDepartmentChange(event.target.value)}
            className={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="searchPosition" className="mb-2 block">
            Position
          </label>

          <input
            id="searchPosition"
            type="search"
            placeholder="Search position"
            value={position}
            onChange={(event) => onPositionChange(event.target.value)}
            className={inputStyle}
          />
        </div>

        <button
          type="button"
          onClick={onClear}
          disabled={!department && !position}
          className="rounded-lg bg-slate-700 px-5 py-3 hover:bg-slate-600 disabled:opacity-50"
        >
          Clear Filters
        </button>
      </div>

      {isFetching && (
        <p role="status" className="text-sm text-slate-400">
          Updating results...
        </p>
      )}
    </div>
  );
};

export default EmployeeSearch;
