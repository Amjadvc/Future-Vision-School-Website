function GalleryFilterBar({ filters, activeFilter, onFilterChange, t }) {
  return (
    <div className="sm:border-app-border-muted sm:bg-app-surface-white/80 mx-auto flex w-fit items-center justify-center gap-1 rounded-full sm:flex-wrap sm:gap-3 sm:border sm:p-2 sm:shadow-[0_10px_30px_rgba(31,71,136,0.08)] sm:backdrop-blur-md lg:mx-0">
      {filters.map((filter) => {
        const isActive = activeFilter === filter;

        return (
          <button
            key={filter}
            type="button"
            onClick={() => onFilterChange(filter)}
            className={`flex cursor-pointer items-center rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all duration-300 sm:text-sm ${
              isActive
                ? 'bg-app-cta-blue text-white'
                : 'text-app-text-muted hover:text-app-cta-blue hover:bg-app-surface-soft bg-transparent'
            }`}
          >
            {t(`galleryImages.filters.${filter}`)}
          </button>
        );
      })}
    </div>
  );
}

export default GalleryFilterBar;
