import React from "react";
import Autocomplete from "@mui/material/Autocomplete";
import type { TextFieldProps } from "@mui/material/TextField";
import { AutocompleteInput } from "./Input";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";
import { SelectComponentProps, SelectOption } from "../form.types";

interface MultiAutoDefaultProps {
  onInputChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const MultiAutoDefaultComponent: React.FC<
  TextFieldProps & SelectComponentProps & MultiAutoDefaultProps
> = (props) => {
  const { options, value, placeholder, onChange, onInputChange, ...rest } =
    props;

  const valueArray = Array.isArray(value) ? value.map(String) : [];
  const selectedValues = options.filter((opt: SelectOption) =>
    valueArray.includes(String(opt.id)),
  );

  const handleAutocompleteChange = (
    _event: React.SyntheticEvent<Element, Event>,
    newValue: SelectOption[] | null,
  ) => {
    if (onChange) {
      const ids = (newValue || []).map((v) => v.id);
      const syntheticEvent = {
        target: { value: ids },
      } as unknown as React.ChangeEvent<HTMLInputElement>;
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
      multiple
      options={options}
      onChange={handleAutocompleteChange}
      onInputChange={handleInputChange}
      getOptionLabel={(option) => option.name}
      isOptionEqualToValue={(option, val) =>
        String(option.id) === String(val.id)
      }
      value={selectedValues}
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
          placeholder={placeholder}
        />
      )}
    />
  );
};

export const MultiAutoDefault = React.memo(MultiAutoDefaultComponent);
