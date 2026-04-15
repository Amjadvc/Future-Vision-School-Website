function PageTitle({ title = '', highlight = '', className }) {
  return (
    <h1
      className={`pageTitle text-app-text-main leading-[1.15] font-extrabold -tracking-[1.8px] ${className}`}
    >
      {title}

      {highlight && (
        <span className="to-brand-orange from-brand-sky block bg-linear-to-r bg-clip-text pb-3 text-transparent">
          {highlight}
        </span>
      )}
    </h1>
  );
}

export default PageTitle;
