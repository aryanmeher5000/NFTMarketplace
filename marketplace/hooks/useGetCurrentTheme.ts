// hooks/useGetCurrentTheme.ts
import { useState, useEffect } from "react";

export default function useGetCurrentTheme(): ["light" | "dark", (theme: "light" | "dark") => void] {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

      const currentTheme = storedTheme || (prefersDark ? "dark" : "light");
      setTheme(currentTheme);
      document.documentElement.classList.toggle("dark", currentTheme === "dark");
    }
  }, []);

  const updateTheme = (newTheme: "light" | "dark") => {
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return [theme, updateTheme];
}
