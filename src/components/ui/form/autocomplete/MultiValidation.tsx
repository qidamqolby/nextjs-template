import React from "react";
import { FieldProps, getIn } from "formik";
import Autocomplete from "@mui/material/Autocomplete";
import type { TextFieldProps } from "@mui/material/TextField";
import { AutocompleteInput } from "./Input";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";
import { SelectComponentProps, SelectOption } from "../form.types";

interface MultiValidationProps {
  onInputChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const MultiAutoValidationComponent: React.FC<
  FieldProps & TextFieldProps & SelectComponentProps & MultiValidationProps
> = (props) => {
  const {
    field,
    form,
    meta,
    placeholder,
    options = [],
    disabled,
    onInputChange,
    error,
    helperText,
    ...rest
  } = props;

  const isTouched = meta?.touched ?? getIn(form.touched, field.name);
  const errorMessage = meta?.error ?? getIn(form.errors, field.name);

  const fieldArray = Array.isArray(field.value) ? field.value.map(String) : [];
  const selectedValues = options.filter((opt: SelectOption) =>
    fieldArray.includes(String(opt.id)),
  );

  const handleChange = (
    _event: React.SyntheticEvent,
    newValue: SelectOption[] | null,
  ) => {
    const ids = (newValue || []).map((v) => v.id);
    form.setFieldValue(field.name, ids);
    form.setFieldTouched(field.name, true);
  };

  const handleInputChange = (
    _event: React.SyntheticEvent,
    newInputValue: string,
  ) => {
    if (onInputChange) {
      const syntheticEvent = {
        target: { value: newInputValue },
      } as React.ChangeEvent<HTMLInputElement>;
      onInputChange(syntheticEvent);
    }
  };

  return (
    <Autocomplete
      multiple
      options={options}
      onChange={handleChange}
      onInputChange={handleInputChange}
      getOptionLabel={(option) => option.name}
      isOptionEqualToValue={(option, val) =>
        String(option.id) === String(val.id)
      }
      value={selectedValues}
      disabled={disabled}
      disableCloseOnSelect
      popupIcon={<KeyboardArrowDown />}
      slotProps={{
        chip: {
          size: "small",
        },
      }}
      renderInput={(params) => (
        <AutocompleteInput
          params={params}
          {...rest}
          name={field.name}
          error={error ?? Boolean(isTouched && errorMessage)}
          helperText={helperText ?? (isTouched && errorMessage)}
          placeholder={placeholder}
        />
      )}
    />
  );
};

export const MultiAutoValidation = React.memo(MultiAutoValidationComponent);
