import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import Head from "next/head";
import Image from "next/image";
import NextLink from "next/link";
import dayjs, { type Dayjs } from "dayjs";
import { Field, Form as FormikForm, Formik, useFormikContext } from "formik";
import AddOutlined from "@mui/icons-material/AddOutlined";
import ArrowDownwardRounded from "@mui/icons-material/ArrowDownwardRounded";
import ArrowUpwardRounded from "@mui/icons-material/ArrowUpwardRounded";
import DashboardOutlined from "@mui/icons-material/DashboardOutlined";
import WidgetsOutlined from "@mui/icons-material/WidgetsOutlined";
import ContentCopyOutlined from "@mui/icons-material/ContentCopyOutlined";
import LogoutOutlined from "@mui/icons-material/LogoutOutlined";
import PaidOutlined from "@mui/icons-material/PaidOutlined";
import PeopleAltOutlined from "@mui/icons-material/PeopleAltOutlined";
import PersonOutlined from "@mui/icons-material/PersonOutlined";
import ArchiveOutlined from "@mui/icons-material/ArchiveOutlined";
import SettingsOutlined from "@mui/icons-material/SettingsOutlined";
import ShoppingCartOutlined from "@mui/icons-material/ShoppingCartOutlined";
import VisibilityOutlined from "@mui/icons-material/VisibilityOutlined";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppShell } from "@/components/ui/app-shell";
import { AccountMenu } from "@/components/ui/account-menu";
import { CardDefault } from "@/components/ui/card";
import { RowActionMenu } from "@/components/ui/row-action-menu";
import { AreaChart, PieChart } from "@/components/ui/chart";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { FormDialog } from "@/components/ui/form-dialog";
import {
  AutoDefault,
  AutoValidation,
  CheckboxDefault,
  CheckboxGroupDefault,
  CheckboxGroupValidation,
  CheckboxValidation,
  DatePickerDefault,
  DatePickerValidation,
  DateTimePickerDefault,
  DateTimePickerValidation,
  MultiAutoDefault,
  MultiAutoValidation,
  RadioGroupDefault,
  RadioGroupValidation,
  SelectDefault,
  SelectValidation,
  SwitchDefault,
  SwitchValidation,
  TextFieldDefault,
  TextFieldValidation,
  TimePickerDefault,
  TimePickerValidation,
  UploadDefault,
  UploadDropzoneDefault,
  UploadDropzoneValidation,
  UploadValidation,
} from "@/components/ui/form";
import { FormActions } from "@/components/ui/form-actions";
import { ActiveFilterChips } from "@/components/ui/active-filter-chips";
import {
  DateRangeFilter,
  type DateRangeValue,
} from "@/components/ui/date-range-filter";
import ImageViewer from "@/components/ui/ImageViewer";
import { MetricCard } from "@/components/ui/metric-card";
import { PageHeader } from "@/components/ui/page-header";
import { SearchFilterBar } from "@/components/ui/search-filter-bar";
import { StatusChip } from "@/components/ui/status-chip";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/states";
import { TableDefault, type TableHeader } from "@/components/ui/table";
import { TabsDefault } from "@/components/ui/tabs";
import { usePageFilter } from "@/hooks/usePageFilter";
import { useNotificationStore } from "@/stores/useNotification";
import type { Filter } from "@/types/filter";
import type { Pagination } from "@/types/pagination";
import type { PaginatedResponse } from "@/types/response";

const navigationItems = [
  { label: "Components", href: "/", icon: <WidgetsOutlined /> },
  { label: "Dashboard", href: "/dashboard", icon: <DashboardOutlined /> },
];

const frameworkOptions = [
  { id: "react", name: "React" },
  { id: "next", name: "Next.js" },
  { id: "mui", name: "MUI" },
  { id: "typescript", name: "TypeScript" },
];

const statusOptions = [
  { id: "active", name: "Active" },
  { id: "draft", name: "Draft" },
  { id: "archived", name: "Archived" },
];

const visibilityOptions = [
  { id: "private", name: "Private" },
  { id: "team", name: "Team" },
  { id: "public", name: "Public" },
];

const viewerImages = [
  {
    src: "/ui-preview-image.svg",
    alt: "Abstract landscape with mountains and a winding path",
    title: "Landscape",
  },
  {
    src: "/ui-preview-detail.svg",
    alt: "Abstract composition with circles and geometric shapes",
    title: "Geometric composition",
  },
];

const defaultPagination: Pagination = { page: 1, limit: 10 };
const defaultFilter: Filter = {};

type PreviewRow = {
  id: string | number;
  name: string;
  category: string;
  amount: number;
  updatedAt?: string;
  children?: PreviewRow[];
};

const previewRows: PreviewRow[] = [
  {
    id: 1,
    name: "Design system",
    category: "In progress",
    amount: 1240,
    children: [
      {
        id: "1-1",
        name: "Component inventory",
        category: "Complete",
        amount: 320,
      },
    ],
  },
  { id: 2, name: "Customer portal", category: "Active", amount: 860 },
  { id: 3, name: "Analytics dashboard", category: "Review", amount: 1540 },
  { id: 4, name: "Mobile onboarding", category: "Active", amount: 720 },
  { id: 5, name: "Content library", category: "Draft", amount: 430 },
  { id: 6, name: "Billing settings", category: "Complete", amount: 980 },
  { id: 7, name: "Team management", category: "In progress", amount: 1120 },
  { id: 8, name: "Product catalog", category: "Active", amount: 670 },
  { id: 9, name: "Search experience", category: "Review", amount: 1380 },
  { id: 10, name: "Notification center", category: "Draft", amount: 510 },
  { id: 11, name: "Account security", category: "Complete", amount: 930 },
  { id: 12, name: "Help center", category: "Active", amount: 590 },
].map((row, index) => ({
  ...row,
  updatedAt: dayjs()
    .startOf("day")
    .subtract(index * 3, "day")
    .format("YYYY-MM-DD"),
}));

const statusColorByLabel: Record<
  string,
  "default" | "success" | "warning" | "info"
> = {
  Active: "success",
  Complete: "success",
  Draft: "default",
  "In progress": "info",
  Review: "warning",
};

const tableHeaders: TableHeader<PreviewRow>[] = [
  { key: "no", label: "#", width: 64 },
  { key: "name", label: "Project", sort: true },
  {
    key: "category",
    label: "Status",
    sort: true,
    render: (row) => (
      <StatusChip
        label={row.category}
        color={statusColorByLabel[row.category] ?? "default"}
      />
    ),
  },
  {
    key: "updatedAt",
    label: "Updated",
    render: (row) =>
      row.updatedAt ? dayjs(row.updatedAt).format("MMM D, YYYY") : "—",
  },
  {
    key: "amount",
    label: "Budget",
    align: "right",
    sort: true,
    render: (row) =>
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(row.amount),
  },
  { key: "expand", label: "Details", width: 88 },
  { key: "action", label: "Action", width: 140 },
];

const projectCategoryOptions = [
  { id: "all", name: "All categories" },
  ...Array.from(new Set(previewRows.map((row) => row.category))).map(
    (category) => ({ id: category, name: category }),
  ),
];

type PreviewFormValues = {
  name: string;
  status: string;
  framework: string;
  technologies: string[];
  acceptTerms: boolean;
  preferredFrameworks: (string | number)[];
  visibility: string;
  notificationEnabled: boolean;
  date: Dayjs | null;
  time: Dayjs | null;
  appointment: Dayjs | null;
  attachment: File | null;
  attachments: File[];
  dropAttachment: File | null;
  dropAttachments: File[];
};

const initialFormValues: PreviewFormValues = {
  name: "",
  status: "active",
  framework: "mui",
  technologies: ["react", "typescript"],
  acceptTerms: false,
  preferredFrameworks: ["react", "typescript"],
  visibility: "team",
  notificationEnabled: true,
  date: dayjs("2026-06-15"),
  time: dayjs("2026-06-15T09:30:00"),
  appointment: dayjs("2026-06-15T09:30:00"),
  attachment: null,
  attachments: [],
  dropAttachment: null,
  dropAttachments: [],
};

type PreviewSectionProps = {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
};

function PreviewSection({
  id,
  title,
  description,
  children,
}: PreviewSectionProps) {
  return (
    <CardDefault padding={3} gap={2}>
      <Stack
        component="section"
        id={id}
        aria-labelledby={`${id}-title`}
        spacing={2}
      >
        <Box>
          <Typography id={`${id}-title`} component="h2" variant="h5">
            {title}
          </Typography>
          {description && (
            <Typography color="text.secondary" variant="body2">
              {description}
            </Typography>
          )}
        </Box>
        {children}
      </Stack>
    </CardDefault>
  );
}

function DefaultFieldsPreview() {
  const [attachments, setAttachments] = useState<File[]>([]);
  const [dropAttachments, setDropAttachments] = useState<File[]>([]);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [preferredFrameworks, setPreferredFrameworks] = useState<
    (string | number)[]
  >(["react", "typescript"]);
  const [visibility, setVisibility] = useState<string | number>("team");
  const [notificationEnabled, setNotificationEnabled] = useState(true);
  const [name, setName] = useState("Example project");
  const [status, setStatus] = useState("active");
  const [framework, setFramework] = useState<string | number>("mui");
  const [technologies, setTechnologies] = useState<(string | number)[]>([
    "react",
    "typescript",
  ]);
  const [date, setDate] = useState<Dayjs | null>(dayjs("2026-06-15"));
  const [time, setTime] = useState<Dayjs | null>(dayjs("2026-06-15T09:30:00"));
  const [appointment, setAppointment] = useState<Dayjs | null>(
    dayjs("2026-06-15T09:30:00"),
  );
  const notify = useNotificationStore((state) => state.notify);

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
        gap: 2,
      }}
    >
      <TextFieldDefault
        label="Text field"
        value={name}
        onChange={(event) => setName(event.target.value)}
        fullWidth
      />
      <SelectDefault
        label="Select"
        options={statusOptions}
        value={status}
        onChange={(event) => setStatus(event.target.value)}
        fullWidth
      />
      <AutoDefault
        label="Autocomplete"
        options={frameworkOptions}
        value={framework}
        onChange={(event) => setFramework(event.target.value)}
        fullWidth
      />
      <MultiAutoDefault
        label="Multiple autocomplete"
        options={frameworkOptions}
        value={technologies}
        onChange={(event) =>
          setTechnologies(event.target.value as unknown as (string | number)[])
        }
        fullWidth
      />
      <CheckboxDefault
        label="I accept the terms"
        checked={acceptTerms}
        onChange={(_event, checked) => setAcceptTerms(checked)}
      />
      <SwitchDefault
        label="Email notifications"
        checked={notificationEnabled}
        onChange={(_event, checked) => setNotificationEnabled(checked)}
        helperText="This switch is controlled by local state."
      />
      <CheckboxGroupDefault
        label="Preferred technologies"
        options={frameworkOptions}
        value={preferredFrameworks}
        onChange={setPreferredFrameworks}
        row
        fullWidth
      />
      <RadioGroupDefault
        label="Project visibility"
        options={visibilityOptions}
        value={visibility}
        onChange={setVisibility}
        row
        fullWidth
      />
      <DatePickerDefault label="Date picker" value={date} onChange={setDate} />
      <TimePickerDefault label="Time picker" value={time} onChange={setTime} />
      <DateTimePickerDefault
        label="Date and time picker"
        value={appointment}
        onChange={setAppointment}
      />
      <UploadDefault
        name="preview-upload"
        label="Single file"
        accept="image/*,.pdf"
        onChange={(file) => {
          if (file) {
            notify({ type: "info", message: `Selected ${file.name}` });
          }
        }}
      />
      <UploadDefault
        name="preview-upload-multiple"
        label="Multiple files"
        accept="image/*,.pdf"
        multiple
        value={attachments}
        onChange={setAttachments}
        helperText="Images or PDF files. New selections are added to the list."
      />
      <UploadDropzoneDefault
        name="preview-dropzone"
        label="Single file dropzone"
        accept="image/*,.pdf"
        helperText="Drop an image or PDF, or use the file picker."
      />
      <UploadDropzoneDefault
        name="preview-dropzone-multiple"
        label="Multiple files dropzone"
        accept="image/*,.pdf"
        multiple
        value={dropAttachments}
        onChange={setDropAttachments}
        helperText="Drop images or PDFs. Remove files individually or clear the list."
      />
    </Box>
  );
}

function PreviewFormActions() {
  const { isSubmitting, resetForm } = useFormikContext<PreviewFormValues>();

  return (
    <FormActions
      submitLabel="Submit to preview validation"
      onCancel={() => {
        void resetForm();
      }}
      loading={isSubmitting}
    />
  );
}

function ValidationFieldsPreview() {
  const notify = useNotificationStore((state) => state.notify);

  return (
    <Formik<PreviewFormValues>
      initialValues={initialFormValues}
      validate={(values) => {
        const errors: {
          name?: string;
          acceptTerms?: string;
          preferredFrameworks?: string;
          visibility?: string;
        } = {};
        if (!values.name.trim()) errors.name = "Name is required";
        if (!values.acceptTerms) {
          errors.acceptTerms = "Accept the terms to continue";
        }
        if (values.preferredFrameworks.length === 0) {
          errors.preferredFrameworks = "Choose at least one technology";
        }
        if (!values.visibility) errors.visibility = "Choose a visibility";
        return errors;
      }}
      onSubmit={async () => {
        await new Promise<void>((resolve) => window.setTimeout(resolve, 700));
        notify({ type: "success", message: "Demo form submitted" });
      }}
    >
      <FormikForm>
        <Stack spacing={2}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(2, minmax(0, 1fr))",
              },
              gap: 2,
            }}
          >
            <Field
              component={TextFieldValidation}
              name="name"
              label="Required text field"
              fullWidth
            />
            <Field
              component={SelectValidation}
              name="status"
              label="Select"
              options={statusOptions}
              fullWidth
            />
            <Field
              component={AutoValidation}
              name="framework"
              label="Autocomplete"
              options={frameworkOptions}
              fullWidth
            />
            <Field
              component={MultiAutoValidation}
              name="technologies"
              label="Multiple autocomplete"
              options={frameworkOptions}
              fullWidth
            />
            <Field
              component={CheckboxValidation}
              name="acceptTerms"
              label="I accept the terms"
            />
            <Field
              component={SwitchValidation}
              name="notificationEnabled"
              label="Email notifications"
              helperText="This setting is optional."
            />
            <Field
              component={CheckboxGroupValidation}
              name="preferredFrameworks"
              label="Preferred technologies"
              options={frameworkOptions}
              row
              fullWidth
            />
            <Field
              component={RadioGroupValidation}
              name="visibility"
              label="Project visibility"
              options={visibilityOptions}
              row
              fullWidth
            />
            <Field
              component={DatePickerValidation}
              name="date"
              label="Date picker"
              fullWidth
            />
            <Field
              component={TimePickerValidation}
              name="time"
              label="Time picker"
              fullWidth
            />
            <Field
              component={DateTimePickerValidation}
              name="appointment"
              label="Date and time picker"
              fullWidth
            />
            <Field
              component={UploadValidation}
              name="attachment"
              label="Single file"
              accept="image/*,.pdf"
              fullWidth
            />
            <Field
              component={UploadValidation}
              name="attachments"
              label="Multiple files"
              accept="image/*,.pdf"
              multiple
              fullWidth
            />
            <Field
              component={UploadDropzoneValidation}
              name="dropAttachment"
              label="Single file dropzone"
              accept="image/*,.pdf"
              fullWidth
            />
            <Field
              component={UploadDropzoneValidation}
              name="dropAttachments"
              label="Multiple files dropzone"
              accept="image/*,.pdf"
              multiple
              fullWidth
            />
          </Box>
          <PreviewFormActions />
        </Stack>
      </FormikForm>
    </Formik>
  );
}

export default function ComponentsPreview() {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [confirmTarget, setConfirmTarget] = useState<string | null>(null);
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [dialogProjectName, setDialogProjectName] = useState("Customer portal");
  const [activeTab, setActiveTab] = useState<string | number>("overview");
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerIndex, setViewerIndex] = useState(0);
  const [tableSearch, setTableSearch] = useState("");
  const [tableCategory, setTableCategory] = useState("all");
  const [tableDateRange, setTableDateRange] = useState<DateRangeValue | null>(
    null,
  );
  const notify = useNotificationStore((state) => state.notify);
  const { filter, pagination, setPagination } = usePageFilter(
    defaultPagination,
    defaultFilter,
  );

  const sortedRows = useMemo(() => {
    const sortColumn = filter.column;
    if (
      sortColumn !== "name" &&
      sortColumn !== "category" &&
      sortColumn !== "amount"
    ) {
      return previewRows;
    }

    const direction = filter.direction === "desc" ? -1 : 1;
    return [...previewRows].sort((a, b) => {
      const left = a[sortColumn];
      const right = b[sortColumn];
      const comparison =
        typeof left === "number" && typeof right === "number"
          ? left - right
          : String(left).localeCompare(String(right));
      return comparison * direction;
    });
  }, [filter.column, filter.direction]);

  const filteredRows = useMemo(() => {
    const search = tableSearch.trim().toLocaleLowerCase();
    return sortedRows.filter((row) => {
      const matchesSearch =
        !search ||
        row.name.toLocaleLowerCase().includes(search) ||
        row.category.toLocaleLowerCase().includes(search);
      const matchesCategory =
        tableCategory === "all" || row.category === tableCategory;
      const updatedAt = row.updatedAt ? dayjs(row.updatedAt) : null;
      const matchesDateRange =
        !tableDateRange ||
        Boolean(
          updatedAt?.isValid() &&
          !updatedAt.isBefore(dayjs(tableDateRange.startDate), "day") &&
          !updatedAt.isAfter(dayjs(tableDateRange.endDate), "day"),
        );
      return matchesSearch && matchesCategory && matchesDateRange;
    });
  }, [sortedRows, tableCategory, tableDateRange, tableSearch]);

  const activeFilters = [
    ...(tableSearch.trim()
      ? [{ id: "search", label: `Search: ${tableSearch.trim()}` }]
      : []),
    ...(tableCategory !== "all"
      ? [{ id: "category", label: `Status: ${tableCategory}` }]
      : []),
    ...(tableDateRange
      ? [
          {
            id: "date-range",
            label: `Updated: ${dayjs(tableDateRange.startDate).format("MMM D, YYYY")} – ${dayjs(tableDateRange.endDate).format("MMM D, YYYY")}`,
          },
        ]
      : []),
  ];

  const clearTableFilters = () => {
    setTableSearch("");
    setTableCategory("all");
    setTableDateRange(null);
    setPagination({ page: 1 });
  };

  const removeTableFilter = (id: string) => {
    if (id === "search") setTableSearch("");
    if (id === "category") setTableCategory("all");
    if (id === "date-range") setTableDateRange(null);
    setPagination({ page: 1 });
  };

  const visibleRows = useMemo(() => {
    const start = (pagination.page - 1) * pagination.limit;
    return filteredRows.slice(start, start + pagination.limit);
  }, [filteredRows, pagination.limit, pagination.page]);

  const tableData: PaginatedResponse<PreviewRow> = {
    currentPage: pagination.page,
    dataPerPage: pagination.limit,
    totalData: filteredRows.length,
    totalPage: Math.ceil(filteredRows.length / pagination.limit),
    list: visibleRows,
  };

  const handleConfirm = () => {
    const target = confirmTarget;
    setConfirmLoading(true);
    window.setTimeout(() => {
      setConfirmLoading(false);
      setConfirmOpen(false);
      setConfirmTarget(null);
      notify({
        type: "success",
        message: target ? `Archived ${target}` : "Confirmation completed",
      });
    }, 700);
  };

  const closeConfirm = () => {
    setConfirmOpen(false);
    setConfirmTarget(null);
  };

  const showNotificationStack = () => {
    notify({ type: "success", message: "First notification in the stack" });
    notify({ type: "info", message: "Second notification in the stack" });
    notify({ type: "warning", message: "Third notification in the stack" });
  };

  return (
    <AppShell
      navigationItems={navigationItems}
      brand="Template UI"
      actions={
        <AccountMenu
          displayName="Alex Morgan"
          secondaryLabel="alex.morgan@example.com"
          actions={[
            {
              id: "profile",
              label: "View profile",
              icon: <PersonOutlined fontSize="small" />,
              onClick: () =>
                notify({ type: "info", message: "Profile action selected" }),
            },
            {
              id: "settings",
              label: "Account settings",
              icon: <SettingsOutlined fontSize="small" />,
              onClick: () =>
                notify({ type: "info", message: "Settings action selected" }),
            },
            {
              id: "sign-out",
              label: "Sign out",
              icon: <LogoutOutlined fontSize="small" />,
              destructive: true,
              onClick: () =>
                notify({
                  type: "info",
                  message: "Sign-out callback selected (demo only)",
                }),
            },
          ]}
        />
      }
    >
      <Head>
        <title>UI component preview</title>
      </Head>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Stack spacing={3}>
          <PageHeader
            title="UI component preview"
            description="A live overview of the shared components included in this template."
            breadcrumbs={[
              { label: "Home", href: "/" },
              { label: "Components" },
            ]}
            actions={
              <Stack direction="row" spacing={1}>
                <Button
                  component={NextLink}
                  href="/dashboard"
                  variant="outlined"
                >
                  Dashboard preview
                </Button>
                <Button variant="contained" onClick={showNotificationStack}>
                  Show 3 notifications
                </Button>
              </Stack>
            }
          />

          <Box component="nav" aria-label="Component preview sections">
            <Stack
              direction="row"
              spacing={1}
              useFlexGap
              sx={{ flexWrap: "wrap" }}
            >
              <Button size="small" href="#layout-feedback">
                Layout and feedback
              </Button>
              <Button size="small" href="#form-controls">
                Form controls
              </Button>
              <Button size="small" href="#data-display">
                Data display
              </Button>
              <Button size="small" href="#media-notifications">
                Media and notifications
              </Button>
            </Stack>
          </Box>

          <PreviewSection
            id="layout-feedback"
            title="Layout and feedback"
            description="AppShell wraps this page. The controls below preview page headings, confirmation, and common content states."
          >
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
              <Button
                startIcon={<AddOutlined />}
                variant="outlined"
                onClick={() => {
                  setConfirmTarget(null);
                  setConfirmOpen(true);
                }}
              >
                Open confirm dialog
              </Button>
              <Button
                variant="outlined"
                onClick={() => setFormDialogOpen(true)}
              >
                Open form dialog
              </Button>
              <Button
                variant="text"
                onClick={() =>
                  notify({ type: "warning", message: "This is a warning" })
                }
              >
                Show warning notification
              </Button>
            </Stack>
            <EmptyState
              title="No saved views"
              description="Create a saved view to make this state useful in a real page."
              action={
                <Button
                  variant="contained"
                  onClick={() =>
                    notify({ type: "info", message: "Create action selected" })
                  }
                >
                  Create a view
                </Button>
              }
            />
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
                gap: 3,
              }}
            >
              <Box>
                <Typography component="h3" variant="subtitle1" sx={{ mb: 1 }}>
                  Loading state
                </Typography>
                <LoadingState label="Loading preview items" rows={4} />
              </Box>
              <Box>
                <Typography component="h3" variant="subtitle1" sx={{ mb: 1 }}>
                  Error state
                </Typography>
                <ErrorState
                  title="Preview data could not be loaded"
                  description="Use the retry action to preview its callback."
                  onRetry={() =>
                    notify({ type: "info", message: "Retry action selected" })
                  }
                />
              </Box>
            </Box>
          </PreviewSection>

          <PreviewSection
            id="form-controls"
            title="Form controls"
            description="Default controls use local state; validation controls are connected to Formik. Submit the form to display validation and notification feedback."
          >
            <Typography component="h3" variant="h6">
              Default controls
            </Typography>
            <DefaultFieldsPreview />
            <Typography component="h3" variant="h6" sx={{ mt: 2 }}>
              Formik validation controls
            </Typography>
            <ValidationFieldsPreview />
          </PreviewSection>

          <PreviewSection
            id="data-display"
            title="Data display"
            description="Card, sortable table with row menus and current-page selection, MUI X charts, and controlled tabs."
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                  md: "repeat(3, minmax(0, 1fr))",
                },
                gap: 2,
              }}
            >
              <MetricCard
                label="Active users"
                value="12,480"
                icon={<PeopleAltOutlined />}
                trend={
                  <Stack
                    direction="row"
                    spacing={0.5}
                    sx={{ alignItems: "center" }}
                  >
                    <ArrowUpwardRounded fontSize="small" color="success" />
                    <Typography variant="body2" color="success.main">
                      12.5% from last month
                    </Typography>
                  </Stack>
                }
              />
              <MetricCard
                label="Monthly revenue"
                value="$48,290"
                icon={<PaidOutlined />}
                trend={
                  <Stack
                    direction="row"
                    spacing={0.5}
                    sx={{ alignItems: "center" }}
                  >
                    <ArrowDownwardRounded fontSize="small" color="error" />
                    <Typography variant="body2" color="error.main">
                      3.2% from last month
                    </Typography>
                  </Stack>
                }
              />
              <MetricCard
                label="Orders"
                value="1,842"
                icon={<ShoppingCartOutlined />}
                trend={
                  <Typography variant="body2" color="text.secondary">
                    This month
                  </Typography>
                }
              />
            </Box>
            <CardDefault padding={2}>
              <Typography variant="subtitle1">Nested card preview</Typography>
              <Typography color="text.secondary" variant="body2">
                The Card wrapper accepts content and spacing options.
              </Typography>
            </CardDefault>
            <Box>
              <Typography component="h3" variant="subtitle1" sx={{ mb: 1 }}>
                Status labels
              </Typography>
              <Stack
                direction="row"
                spacing={1}
                useFlexGap
                sx={{ flexWrap: "wrap" }}
              >
                <StatusChip label="Active" color="success" />
                <StatusChip label="In progress" color="info" />
                <StatusChip label="Review" color="warning" />
                <StatusChip label="Draft" />
              </Stack>
            </Box>
            <SearchFilterBar
              searchValue={tableSearch}
              onSearchChange={(value) => {
                setTableSearch(value);
                setPagination({ page: 1 });
              }}
              filters={
                <>
                  <SelectDefault
                    label="Category"
                    size="small"
                    options={projectCategoryOptions}
                    value={tableCategory}
                    onChange={(event) => {
                      setTableCategory(String(event.target.value));
                      setPagination({ page: 1 });
                    }}
                    sx={{ minWidth: { xs: "100%", sm: 190 } }}
                  />
                  <DateRangeFilter
                    value={tableDateRange}
                    onChange={(value) => {
                      setTableDateRange(value);
                      setPagination({ page: 1 });
                    }}
                  />
                </>
              }
              onReset={clearTableFilters}
            />
            <ActiveFilterChips
              filters={activeFilters}
              onRemove={removeTableFilter}
              onClearAll={clearTableFilters}
            />
            <TableDefault<PreviewRow>
              header={tableHeaders}
              data={tableData}
              isLoading={false}
              isError={false}
              selectable
              renderBulkActions={(selectedRows, clearSelection) => (
                <Button
                  size="small"
                  variant="contained"
                  onClick={() => {
                    notify({
                      type: "success",
                      message: `Marked ${selectedRows.length} projects as reviewed`,
                    });
                    clearSelection();
                  }}
                >
                  Mark as reviewed
                </Button>
              )}
              action={(row) => (
                <RowActionMenu
                  label={`Actions for ${row.name}`}
                  actions={[
                    {
                      id: "view",
                      label: "View project",
                      icon: <VisibilityOutlined fontSize="small" />,
                      onClick: () =>
                        notify({
                          type: "info",
                          message: `Selected ${row.name}`,
                        }),
                    },
                    {
                      id: "copy-id",
                      label: "Copy project ID",
                      icon: <ContentCopyOutlined fontSize="small" />,
                      onClick: () => {
                        if (!navigator.clipboard) {
                          notify({
                            type: "error",
                            message: "Clipboard access is unavailable",
                          });
                          return;
                        }
                        void navigator.clipboard
                          .writeText(String(row.id))
                          .then(() =>
                            notify({
                              type: "success",
                              message: `Copied ID for ${row.name}`,
                            }),
                          )
                          .catch(() =>
                            notify({
                              type: "error",
                              message: "Could not copy the project ID",
                            }),
                          );
                      },
                    },
                    {
                      id: "share",
                      label: "Share project (coming soon)",
                      disabled: true,
                      onClick: () =>
                        notify({
                          type: "warning",
                          message: "This disabled action should not run",
                        }),
                    },
                    {
                      id: "archive",
                      label: "Archive project",
                      icon: <ArchiveOutlined fontSize="small" />,
                      destructive: true,
                      onClick: () => {
                        setConfirmTarget(row.name);
                        setConfirmOpen(true);
                      },
                    },
                  ]}
                />
              )}
            />
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
                gap: 3,
              }}
            >
              <Box>
                <Typography component="h3" variant="subtitle1" sx={{ mb: 1 }}>
                  Area chart
                </Typography>
                <AreaChart
                  categories={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]}
                  series={[
                    { name: "Visitors", data: [12, 19, 15, 24, 21, 31] },
                    { name: "Signups", data: [4, 8, 7, 12, 11, 16] },
                  ]}
                  height={280}
                />
              </Box>
              <Box>
                <Typography component="h3" variant="subtitle1" sx={{ mb: 1 }}>
                  Pie chart
                </Typography>
                <PieChart
                  label={["Direct", "Search", "Referral", "Social"]}
                  series={[42, 28, 18, 12]}
                  height={280}
                />
              </Box>
            </Box>
            <Box>
              <TabsDefault
                type="preview"
                value={activeTab}
                listValue={[
                  { id: "overview", name: "Overview" },
                  { id: "activity", name: "Activity" },
                  { id: "settings", name: "Settings" },
                ]}
                handleChange={(_event, _type, value) => setActiveTab(value)}
              />
              <Typography color="text.secondary" sx={{ pt: 2 }}>
                Selected tab: {activeTab}
              </Typography>
            </Box>
          </PreviewSection>

          <PreviewSection
            id="media-notifications"
            title="Media and notifications"
            description="Open an image to try the MUI viewer, gallery navigation, zoom, and rotation. Notification actions use the app-level notification host."
          >
            <Stack
              direction="row"
              useFlexGap
              spacing={2}
              sx={{ flexWrap: "wrap" }}
            >
              {viewerImages.map((image, index) => (
                <Button
                  key={image.src}
                  variant="outlined"
                  aria-label={"View " + image.title}
                  onClick={() => {
                    setViewerIndex(index);
                    setViewerOpen(true);
                  }}
                  sx={{ p: 1 }}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={240}
                    height={150}
                    style={{ display: "block", objectFit: "cover" }}
                  />
                </Button>
              ))}
            </Stack>
            <ImageViewer
              images={viewerImages}
              open={viewerOpen}
              initialIndex={viewerIndex}
              onClose={() => setViewerOpen(false)}
            />
            <Button
              sx={{ alignSelf: "flex-start" }}
              variant="contained"
              onClick={() =>
                notify({ type: "success", message: "Notification preview" })
              }
            >
              Trigger notification
            </Button>
          </PreviewSection>
        </Stack>
      </Container>

      <ConfirmDialog
        open={confirmOpen}
        title={
          confirmTarget
            ? `Archive ${confirmTarget}?`
            : "Confirm preview action?"
        }
        description={
          confirmTarget
            ? "The calling page owns this destructive action and its confirmation."
            : "This dialog demonstrates the controlled confirmation flow."
        }
        confirmLabel="Confirm"
        loading={confirmLoading}
        onConfirm={handleConfirm}
        onClose={closeConfirm}
      />
      <FormDialog
        open={formDialogOpen}
        title="Edit project"
        onClose={() => setFormDialogOpen(false)}
        actions={
          <>
            <Button onClick={() => setFormDialogOpen(false)}>Cancel</Button>
            <Button
              variant="contained"
              onClick={() => {
                setFormDialogOpen(false);
                notify({ type: "success", message: "Project details saved" });
              }}
            >
              Save
            </Button>
          </>
        }
      >
        <Stack spacing={2} sx={{ pt: 1 }}>
          <Typography color="text.secondary" variant="body2">
            The dialog provides the layout; the caller owns its actions.
          </Typography>
          <TextFieldDefault
            label="Project name"
            value={dialogProjectName}
            onChange={(event) => setDialogProjectName(event.target.value)}
            fullWidth
          />
        </Stack>
      </FormDialog>
    </AppShell>
  );
}
