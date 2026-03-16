import { createContext, useContext, useState, useEffect } from "react";

const DarkModeContext = createContext();

export function DarkModeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => {
    // localStorage'dan al veya sistem tercihini kontrol et
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) {
      return JSON.parse(saved);
    }
    return false;
  });

  // Initial dark mode uygula - sayfa yüklendiğinde
  useEffect(() => {
    const saved = localStorage.getItem("darkMode");
    const isDark = saved !== null ? JSON.parse(saved) : false;
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  useEffect(() => {
    // dark mode değiştiğinde localStorage'a kaydet
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
    
    // document.classList'i güncelle
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <DarkModeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
}

/* eslint-disable react-refresh/only-export-components */
export function useDarkMode() {
  const context = useContext(DarkModeContext);
  if (!context) {
    throw new Error("useDarkMode must be used within a DarkModeProvider");
  }
  return context;
}
