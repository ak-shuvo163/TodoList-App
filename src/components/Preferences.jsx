import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleDarkMode } from "../redux/features/preference/DarkSlice";

const Preferences = () => {
  const darkMode = useSelector((state) => state.dark.darkMode);
  const dispatch = useDispatch();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 transition-colors duration-500 p-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 transition-colors duration-500 text-center">
        <h2 className="text-4xl font-extrabold mb-4 text-gray-900 dark:text-gray-100">
          🌙 Preferences
        </h2>
        <p className="mb-6 text-lg text-gray-700 dark:text-gray-300">
          Dark Mode:{" "}
          <span className="font-semibold text-blue-600 dark:text-blue-400">
            {darkMode ? "Enabled" : "Disabled"}
          </span>
        </p>
        <button
          onClick={() => dispatch(toggleDarkMode())}
          className="w-full px-6 py-3 rounded-xl font-semibold bg-blue-600 text-white dark:bg-gray-700 dark:text-gray-200 hover:bg-blue-700 dark:hover:bg-gray-600 transition-all duration-300"
        >
          {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        </button>
      </div>
    </div>
  );
};

export default Preferences;
