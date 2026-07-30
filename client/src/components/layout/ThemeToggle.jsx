import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "../../context/ThemeContext";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="fixed bottom-8 left-8 z-50 h-14 w-14 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xl hover:scale-110 duration-300 flex items-center justify-center"
    >
      {theme === "dark" ? (
        <FiSun size={22} />
      ) : (
        <FiMoon size={22} />
      )}
    </button>
  );
};

export default ThemeToggle;