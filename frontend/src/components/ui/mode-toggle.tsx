import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/ui/theme-provider";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ModeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // Prevents hydration mismatch in Next.js

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <>
      {theme === "dark" ? (
        <Button variant="outline" size="icon" onClick={toggleTheme}>
          <Sun className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Switch to light mode</span>
        </Button>
      ) : (
        <Button variant="outline" size="icon" onClick={toggleTheme}>
          <Moon className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Switch to dark mode</span>
        </Button>
      )}
    </>
  );
}
