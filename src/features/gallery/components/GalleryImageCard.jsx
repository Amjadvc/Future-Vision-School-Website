function getCardHeight(id) {
  const heights = [
    'h-[260px]',
    'h-[320px]',
    'h-[280px]',
    'h-[360px]',
    'h-[300px]',
    'h-[250px]',
  ];

  return heights[id % heights.length];
}

function GalleryImageCard({ image, isOpened, onToggle, isRTL, t }) {
  return (
    <div
      className={`group bg-app-surface-white relative overflow-hidden rounded-[28px] border border-white/50 shadow-[0_12px_40px_rgba(16,24,40,0.10)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(16,24,40,0.16)] ${getCardHeight(image.id)}`}
    >
      <img
        src={image.src}
        alt={image.title}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 md:group-hover:scale-110"
      />

      <div
        className={`from-app-overlay-dark/85 via-app-overlay-dark/30 absolute inset-0 bg-linear-to-t to-transparent transition-all duration-300 ${
          isOpened ? 'opacity-100' : 'opacity-90'
        }`}
      />

      <div className={`absolute top-4 ${isRTL ? 'right-4' : 'left-4'}`}>
        <span className="bg-app-overlay-neutral/15 rounded-full border border-white/20 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-md">
          {t(`galleryImages.categories.${image.category}`)}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onToggle(image.id)}
        className={`bg-app-overlay-neutral/30 absolute top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white backdrop-blur-md transition-all duration-300 md:hidden ${
          isRTL ? 'left-4' : 'right-4'
        }`}
        aria-label={
          isOpened
            ? t('galleryImages.toggleHide')
            : t('galleryImages.toggleShow')
        }
      >
        <span className="text-sm font-bold">{isOpened ? '−' : '+'}</span>
      </button>

      <div className="absolute inset-x-0 bottom-0 p-5">
        <div
          className={`transition-all duration-500 ${
            isOpened ? 'translate-y-0' : 'translate-y-4 md:translate-y-4'
          } md:group-hover:translate-y-0`}
        >
          <p className="mb-1 text-lg font-semibold text-white">{image.title}</p>

          <p
            className={`max-w-[90%] text-sm text-white/75 transition-all duration-500 ${
              isOpened ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'
            } md:max-h-24 md:opacity-0 md:group-hover:opacity-100`}
          >
            {image.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default GalleryImageCard;
