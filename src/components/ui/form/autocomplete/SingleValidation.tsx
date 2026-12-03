import React from "react";
import { FieldProps, getIn } from "formik";
import Autocomplete from "@mui/material/Autocomplete";
import type { TextFieldProps } from "@mui/material/TextField";
import { AutocompleteInput } from "./Input";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";
import { SelectComponentProps, SelectOption } from "../form.types";

interface AutoValidationProps {
  onInputChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const AutoValidationComponent: React.FC<
  FieldProps & TextFieldProps & SelectComponentProps & AutoValidationProps
> = (props) => {
  const {
    error,
    helperText,
    field,
    form,
    meta,
    placeholder,
    options,
    disabled,
    onInputChange,
    ...rest
  } = props;

  const isTouched = meta?.touched ?? getIn(form.touched, field.name);
  const errorMessage = meta?.error ?? getIn(form.errors, field.name);

  const selectedValue =
    options.find((opt: SelectOption) => opt.id === field.value) ?? null;

  const handleAutocompleteChange = (
    _event: React.SyntheticEvent<Element, Event>,
    newValue: SelectOption | null,
  ) => {
    form.setFieldValue(field.name, newValue?.id ?? "");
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
      options={options}
      onChange={handleAutocompleteChange}
      onInputChange={handleInputChange}
      getOptionLabel={(option) => option.name}
      isOptionEqualToValue={(option, val) => option.id === val.id}
      value={selectedValue}
      disabled={disabled}
      popupIcon={<KeyboardArrowDown />}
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

export const AutoValidation = React.memo(AutoValidationComponent);
