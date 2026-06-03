import { useEffect } from "react";
import { useSelector } from "react-redux";

function ThemeHandler() {
  const theme = useSelector((state) => state.theme.mode);

  useEffect(() => {
    if (theme === "dark") {
      document.body.classList.add("invert");
    } else {
      document.body.classList.remove("invert");
    }
  }, [theme]);

  return null;
}

export default ThemeHandler;