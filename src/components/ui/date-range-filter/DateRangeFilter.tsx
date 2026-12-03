import { useState } from "react";
import type { MouseEvent } from "react";
import type { Dayjs } from "dayjs";
import dayjs from "dayjs";
import CalendarMonthOutlined from "@mui/icons-material/CalendarMonthOutlined";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Popover from "@mui/material/Popover";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { SxProps, Theme } from "@mui/material/styles";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

export type DateRangeValue = {
  startDate: string;
  endDate: string;
};

export type DateRangePreset = {
  id: string;
  label: string;
  getRange: (today: Dayjs) => DateRangeValue;
};

export type DateRangeFilterProps = {
  value: DateRangeValue | null;
  onChange: (value: DateRangeValue | null) => void;
  presets?: readonly DateRangePreset[];
  label?: string;
  disabled?: boolean;
  sx?: SxProps<Theme>;
};

const toISODate = (date: Dayjs) => date.format("YYYY-MM-DD");

const defaultPresets: readonly DateRangePreset[] = [
  {
    id: "last-7-days",
    label: "Last 7 days",
    getRange: (today) => ({
      startDate: toISODate(today.subtract(6, "day")),
      endDate: toISODate(today),
    }),
  },
  {
    id: "last-30-days",
    label: "Last 30 days",
    getRange: (today) => ({
      startDate: toISODate(today.subtract(29, "day")),
      endDate: toISODate(today),
    }),
  },
  {
    id: "this-month",
    label: "This month",
    getRange: (today) => ({
      startDate: toISODate(today.startOf("month")),
      endDate: toISODate(today),
    }),
  },
  {
    id: "last-month",
    label: "Last month",
    getRange: (today) => {
      const lastMonth = today.subtract(1, "month");
      return {
        startDate: toISODate(lastMonth.startOf("month")),
        endDate: toISODate(lastMonth.endOf("month")),
      };
    },
  },
];

function parseDate(value: string | undefined): Dayjs | null {
  if (!value) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;

  const [, year, month, day] = match;
  const date = dayjs(new Date(Number(year), Number(month) - 1, Number(day)));
  return date.isValid() && toISODate(date) === value ? date : null;
}

export function DateRangeFilter({
  value,
  onChange,
  presets = defaultPresets,
  label = "Date range",
  disabled = false,
  sx,
}: DateRangeFilterProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [draftStart, setDraftStart] = useState<Dayjs | null>(null);
  const [draftEnd, setDraftEnd] = useState<Dayjs | null>(null);
  const open = Boolean(anchorEl);
  const startDate = parseDate(value?.startDate);
  const endDate = parseDate(value?.endDate);
  const valueLabel =
    startDate && endDate
      ? `${startDate.format("DD/MM/YYYY")} - ${endDate.format("DD/MM/YYYY")}`
      : label;
  const isDraftValid = Boolean(
    draftStart &&
    draftEnd &&
    draftStart.isValid() &&
    draftEnd.isValid() &&
    !draftEnd.isBefore(draftStart, "day"),
  );

  const openPopover = (event: MouseEvent<HTMLButtonElement>) => {
    setDraftStart(startDate);
    setDraftEnd(endDate);
    setAnchorEl(event.currentTarget);
  };

  const closePopover = () => setAnchorEl(null);

  const selectPreset = (preset: DateRangePreset) => {
    onChange(preset.getRange(dayjs().startOf("day")));
    closePopover();
  };

  const applyCustomRange = () => {
    if (!draftStart || !draftEnd || !isDraftValid) return;
    onChange({
      startDate: toISODate(draftStart),
      endDate: toISODate(draftEnd),
    });
    closePopover();
  };

  return (
    <>
      <Button
        type="button"
        variant="outlined"
        size="small"
        startIcon={<CalendarMonthOutlined />}
        disabled={disabled}
        aria-label={
          value ? `${label}: ${valueLabel}` : `Select ${label.toLowerCase()}`
        }
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={openPopover}
        sx={sx}
      >
        {valueLabel}
      </Button>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={closePopover}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        slotProps={{
          paper: {
            sx: {
              mt: 1,
              p: 2,
              width: "min(380px, calc(100vw - 32px))",
              maxHeight: "calc(100vh - 32px)",
              overflowY: "auto",
            },
          },
        }}
      >
        <Stack spacing={1.5} role="dialog" aria-label={`${label} options`}>
          <Typography variant="subtitle2">Quick ranges</Typography>
          <Stack direction="row" useFlexGap sx={{ flexWrap: "wrap", gap: 1 }}>
            {presets.map((preset) => (
              <Button
                key={preset.id}
                type="button"
                size="small"
                variant="outlined"
                onClick={() => selectPreset(preset)}
              >
                {preset.label}
              </Button>
            ))}
          </Stack>
          <Divider />
          <Typography variant="subtitle2">Custom range</Typography>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Stack spacing={1.5}>
              <DatePicker
                label="Start date"
                value={draftStart}
                onChange={(date) => {
                  setDraftStart(date);
                  if (
                    date?.isValid() &&
                    draftEnd?.isValid() &&
                    draftEnd.isBefore(date, "day")
                  ) {
                    setDraftEnd(null);
                  }
                }}
                format="DD/MM/YYYY"
                disabled={disabled}
                slotProps={{ textField: { size: "small", fullWidth: true } }}
              />
              <DatePicker
                label="End date"
                value={draftEnd}
                minDate={draftStart?.isValid() ? draftStart : undefined}
                onChange={setDraftEnd}
                format="DD/MM/YYYY"
                disabled={disabled}
                slotProps={{ textField: { size: "small", fullWidth: true } }}
              />
            </Stack>
          </LocalizationProvider>
          <Stack
            direction="row"
            spacing={1}
            sx={{ justifyContent: "flex-end" }}
          >
            <Button
              type="button"
              size="small"
              color="inherit"
              disabled={disabled}
              onClick={() => {
                onChange(null);
                closePopover();
              }}
              sx={{ mr: "auto" }}
            >
              Clear
            </Button>
            <Button type="button" size="small" onClick={closePopover}>
              Cancel
            </Button>
            <Button
              type="button"
              size="small"
              variant="contained"
              disabled={disabled || !isDraftValid}
              onClick={applyCustomRange}
            >
              Apply
            </Button>
          </Stack>
        </Stack>
      </Popover>
    </>
  );
}
