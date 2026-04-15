function ButtonGroup({ children, className = '' }) {
  return (
    <div
      className={`flex w-full flex-col items-center gap-5 md:w-auto md:flex-row ${className}`}
    >
      {children}
    </div>
  );
}

export default ButtonGroup;
