export const useTheme = () => {
  const theme = useState<"light" | "dark">("theme", () => "light");

  const apply = (t: "light" | "dark") => {
    theme.value = t;
    if (import.meta.client) {
      document.documentElement.setAttribute("data-theme", t);
      localStorage.setItem("theme", t);
    }
  };

  const toggle = () => apply(theme.value === "light" ? "dark" : "light");

  if (import.meta.client) {
    onMounted(() => {
      const saved = localStorage.getItem("theme") as "light" | "dark" | null;
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      apply(saved ?? (prefersDark ? "dark" : "light"));
    });
  }

  return { theme, toggle };
};
