import AppDownloadContent from './AppDownloadContent';
import AppDownloadImage from './AppDownloadImage';

const AppDownload = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-blue-400 via-blue-500 to-blue-600 px-4 py-16 lg:px-10 lg:py-20 dark:bg-linear-to-br dark:from-[#0f1c2c] dark:via-[#132235] dark:to-[#08131f]">
      <div className="relative z-20 container mx-auto flex flex-col items-center justify-between gap-12 lg:flex-row lg:gap-16">
        <AppDownloadContent />
        <AppDownloadImage />
      </div>

      <div className="absolute right-0 bottom-0 left-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
            fillOpacity="0.1"
          />
        </svg>
      </div>
    </section>
  );
};

export default AppDownload;
