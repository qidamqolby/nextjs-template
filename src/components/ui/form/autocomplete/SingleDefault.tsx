import React from "react";
import Autocomplete from "@mui/material/Autocomplete";
import type { TextFieldProps } from "@mui/material/TextField";
import { AutocompleteInput } from "./Input";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";
import { SelectComponentProps, SelectOption } from "../form.types";

interface AutoDefaultProps {
  onInputChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const AutoDefaultComponent: React.FC<
  TextFieldProps & SelectComponentProps & AutoDefaultProps
> = (props) => {
  const { options, value, placeholder, onChange, onInputChange, ...rest } =
    props;

  const selectedValue =
    options.find((opt: SelectOption) => opt.id === value) ?? null;

  const handleAutocompleteChange = (
    _event: React.SyntheticEvent<Element, Event>,
    newValue: SelectOption | null,
  ) => {
    if (onChange) {
      const syntheticEvent = {
        target: { value: newValue?.id ?? "" },
      } as React.ChangeEvent<HTMLInputElement>;
      onChange(syntheticEvent);
    }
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
      popupIcon={<KeyboardArrowDown />}
      renderInput={(params) => (
        <AutocompleteInput
          params={params}
          {...rest}
          placeholder={placeholder}
        />
      )}
    />
  );
};

export const AutoDefault = React.memo(AutoDefaultComponent);
