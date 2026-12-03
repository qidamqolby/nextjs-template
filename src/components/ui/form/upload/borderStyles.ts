import type { Theme } from "@mui/material/styles";

type UploadBorderOptions = {
  disabled?: boolean;
  error?: boolean;
};

export const getUploadBorderStyles = (
  theme: Theme,
  { disabled = false, error = false }: UploadBorderOptions = {},
) => {
  const defaultBorderColor = theme.vars
    ? theme.alpha(theme.vars.palette.common.onBackground, 0.23)
    : theme.palette.mode === "light"
      ? "rgba(0, 0, 0, 0.23)"
      : "rgba(255, 255, 255, 0.23)";
  const activeBorderColor = error
    ? theme.palette.error.main
    : theme.palette.text.primary;

  return {
    borderColor: disabled
      ? theme.palette.action.disabled
      : error
        ? theme.palette.error.main
        : defaultBorderColor,
    ...(!disabled && {
      "&:hover": {
        borderColor: activeBorderColor,
      },
      "&.Mui-focusVisible": {
        borderColor: error
          ? theme.palette.error.main
          : theme.palette.primary.main,
        borderWidth: 2,
      },
      "@media (hover: none)": {
        "&:hover": {
          borderColor: error ? theme.palette.error.main : defaultBorderColor,
        },
      },
    }),
  };
};
