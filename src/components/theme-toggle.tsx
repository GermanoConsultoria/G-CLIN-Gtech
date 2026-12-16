import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";

export function ThemeToggle({ isCollapsed = false }: { isCollapsed?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={isCollapsed ? (isDark ? "Tema claro" : "Tema escuro") : undefined}
      aria-label={isDark ? "Ativar tema claro" : "Ativar tema escuro"}
      className={`flex items-center rounded-lg text-sm font-medium text-foreground/80 transition-colors hover:bg-foreground/5 ${
        isCollapsed ? "justify-center p-2" : "w-full justify-start gap-3 px-4 py-3"
      }`}
    >
      {isDark ? (
        <Sun className="h-6 w-6 shrink-0 text-[#6E95BE]" />
      ) : (
        <Moon className="h-6 w-6 shrink-0 text-[#4A688C]" />
      )}
      {!isCollapsed && <span>{isDark ? "Tema claro" : "Tema escuro"}</span>}
    </button>
  );
}
