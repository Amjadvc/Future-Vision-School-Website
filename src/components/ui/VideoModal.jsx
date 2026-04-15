import { useEffect, useRef } from 'react';
import { useOutsideClick } from '../../hooks/useOutsideClick';

const VideoModal = ({ isOpen, onClose, videoSrc }) => {
  const videoRef = useRef(null);
  const modalRef = useOutsideClick(onClose);

  useEffect(() => {
    if (!isOpen) return;

    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleEsc);

    return () => {
      document.body.style.overflow = 'auto';
      document.removeEventListener('keydown', handleEsc);

      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 px-4 backdrop-blur-md">
      <div className="bg-brand-orange/5 absolute inset-0"></div>

      <div
        ref={modalRef}
        className="bg-page-background relative w-auto max-w-4xl rounded-2xl p-1"
      >
        <div className="overflow-hidden rounded-2xl">
          <video
            ref={videoRef}
            controls
            autoPlay
            className="max-h-[80vh] w-full rounded-2xl"
          >
            <source src={videoSrc} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;
