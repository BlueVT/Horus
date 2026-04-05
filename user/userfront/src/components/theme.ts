import { PaletteMode } from "@mui/material";
import { ThemeOptions } from "@mui/material/styles";

export const getDesignTokens = (mode: PaletteMode): ThemeOptions => ({
  palette: {
    mode,
    ...(mode === "light"
      ? {
          primary: {
            main: "#FFDBB6",
          },
        }
      : {
          primary: {
            main: "#FFDBB6",
          },
        }),
  },
});
