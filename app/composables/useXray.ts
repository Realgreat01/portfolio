export const useXray = () => {
  const enabled = useState<boolean>("xray-enabled", () => false);

  const apply = (v: boolean) => {
    enabled.value = v;
    if (import.meta.client) {
      document.documentElement.setAttribute("data-xray", v ? "on" : "off");
    }
  };

  const toggle = () => apply(!enabled.value);

  return { enabled, apply, toggle };
};
