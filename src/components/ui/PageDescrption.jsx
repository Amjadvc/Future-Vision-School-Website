function PageDescrption({ text = '', className = '' }) {
  return (
    <p
      className={`desc text-app-text-body text-[16px] font-medium lg:text-[18px] xl:text-[20px] ${className}`}
    >
      {text}
    </p>
  );
}

export default PageDescrption;
