import { FiMoon, FiSun } from 'react-icons/fi';
import { useDarkMode } from '../../context/DarkModeContext';

function DarkModeToggle() {
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return (
    <button
      type="button"
      onClick={toggleDarkMode}
      aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDarkMode ? 'Light mode' : 'Dark mode'}
      className="text-app-text-main border-app-border-soft bg-app-surface-white hover:bg-app-surface-hover flex cursor-pointer items-center justify-center rounded-full border p-2 transition"
    >
      {isDarkMode ? (
        <FiSun size={20} className="text-yellow-400" />
      ) : (
        <FiMoon size={20} />
      )}
    </button>
  );
}

export default DarkModeToggle;
