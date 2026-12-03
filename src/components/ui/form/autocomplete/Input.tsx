import TextField, { type TextFieldProps } from "@mui/material/TextField";
import type { AutocompleteRenderInputParams } from "@mui/material/Autocomplete";
import { mergeSlotProps } from "@mui/material/utils";

export function AutocompleteInput({
  params,
  slotProps,
  ...props
}: TextFieldProps & { params: AutocompleteRenderInputParams }) {
  return (
    <TextField
      {...params}
      {...props}
      slotProps={{
        ...params.slotProps,
        ...slotProps,
        input: mergeSlotProps(slotProps?.input, params.slotProps.input),
        htmlInput: mergeSlotProps(
          slotProps?.htmlInput,
          params.slotProps.htmlInput,
        ),
        inputLabel: mergeSlotProps(
          slotProps?.inputLabel,
          params.slotProps.inputLabel,
        ),
      }}
    />
  );
}
