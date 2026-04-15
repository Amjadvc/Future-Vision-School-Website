function FormField({ label, error, children }) {
  return (
    <div className="space-y-2">
      <label className="text-app-text-body block text-sm font-semibold">
        {label}
      </label>
      {children}
      {error ? <p className="text-[12px] text-red-500">{error}</p> : null}
    </div>
  );
}

export default FormField;
