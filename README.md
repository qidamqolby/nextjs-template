# Next.js Template

A general-purpose application foundation built with the Pages Router,
TypeScript, and MUI/Emotion. The template runs without authentication,
a database, or external services.

## Requirements

- Node.js **24 or later**; Node.js 24 is the reference version.
- pnpm **10.26.0 or later**; `packageManager` sets pnpm to 10.26.0.

If you use nvm, run `nvm use` to follow `.nvmrc`.
On nvm-windows, run `nvm use 24` after installing Node.js 24.
Engine checks are enabled through `.npmrc`.

## Getting started

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000. An environment file is optional.
To change the application name, copy `.env.example` to `.env.local`,
update `NEXT_PUBLIC_APP_NAME`, and restart the development server.
Public environment values are included in the production bundle at build time.
The root route is the component catalog; open `/dashboard` for the local
sample store and site overview. The local product, order, and live chat demos
are available at `/dashboard/products`, `/dashboard/orders`, and
`/dashboard/chat`.

## Commands

| Command             | Purpose                                     |
| ------------------- | ------------------------------------------- |
| `pnpm dev`          | Start the development server with Turbopack |
| `pnpm build`        | Create a production build                   |
| `pnpm start`        | Start the production server on port 3000    |
| `pnpm typecheck`    | Check TypeScript types                      |
| `pnpm lint`         | Lint code with ESLint                       |
| `pnpm format`       | Format files with Prettier                  |
| `pnpm format:check` | Check formatting without changing files     |

To run the production build locally:

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

Change the server port with `pnpm dev --port 3001` or
`pnpm start --port 3001`.

## Project structure

```text
public/                  Static assets and favicon
src/
  pages/                 Page implementations and Pages Router configuration
    _app.tsx             Application providers, metadata, and notifications
    _document.tsx        HTML document and Emotion SSR
    index.tsx            Interactive UI component preview route
    dashboard/index.tsx  Sample store and site overview route
    dashboard/products.tsx Local product catalog route
    dashboard/orders.tsx   Local order management route
    dashboard/chat.tsx     Local live chat route
  components/dashboard/  Dashboard pages, shared shell, and sample data
  components/preview/    Interactive shared UI component showcase
  components/ui/         AppShell, PageHeader, dialogs, states, Card, Form, Table
  config/                Application name and MUI theme
  hooks/                 Formik and filter/pagination hooks
  lib/                   Emotion cache, query parameters, number formatting, downloads
  stores/                Modal, notification, filter, and pagination state
  styles/                Global CSS
  types/                 Filter, pagination, response, and page layout types
```

Use the `@/` alias to import from `src/`. The structure follows Pages Router
conventions and organizes shared code by responsibility. Next.js supports
several ways to organize code; folders such as `components`, `lib`, and `hooks`
are project choices, not framework-mandated names. See the
[Next.js project structure guide](https://nextjs.org/docs/pages/getting-started/project-structure).

Example imports:

```tsx
import { TextFieldDefault, SelectValidation } from "@/components/ui/form";
import { TableDefault, type TableProps } from "@/components/ui/table";
import { usePageFilter } from "@/hooks/usePageFilter";
import useCustomFormik from "@/hooks/useCustomFormik";
import { useNotificationStore } from "@/stores/useNotification";
import type { PaginatedResponse } from "@/types/response";
```

### Adding a page

Add page components directly under `src/pages/`. For example,
`src/pages/profile.tsx` becomes the `/profile` route, and
`src/pages/products/[id].tsx` becomes the dynamic `/products/:id` route.

`.ts` and `.tsx` files in `src/pages/` can become routes. Keep supporting
components, hooks, libraries, and types outside that folder. When a business
feature needs multiple modules, group related code under
`src/features/<feature-name>/` as needed.

Provide a per-page layout through `Page.getLayout`, using the
`NextPageWithLayout` type from `@/types/next`. ThemeProvider, CssBaseline,
notifications, and Emotion SSR are configured in `_app.tsx` and `_document.tsx`.

The theme uses the default MUI palette and shape with a system font stack.
Update `src/config/theme.ts` to customize the appearance. Global CSS is limited
to root layout sizing in `src/styles/globals.css` and is imported from
`src/pages/_app.tsx`; `CssBaseline` provides the browser reset.

### UI template components

Components follow the palette, typography, breakpoints, and spacing in the MUI
theme. `AppShell` uses navigation provided by its caller, either as a flat list
or as collapsible groups. Items without a route can be marked disabled and show
a secondary label. The Drawer is permanent from the `md` breakpoint and
temporary on small screens. `PageHeader` supports breadcrumbs and action
buttons. The dashboard route uses local sample data only; its unfinished pages
share in-memory product/order changes and reset when the page is reloaded.
Unfinished pages are disabled in navigation. The confirmation dialog is controlled through
props; callers can connect it to `useModalStore` if they store dialog state
there. Import MUI components and icons from their component-specific
package paths, such as `@mui/material/Button` and
`@mui/icons-material/Menu`. Import MUI APIs from dedicated modules such as
`@mui/material/styles` when applicable.

```tsx
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import {
  AppShell,
  type AppShellNavigationItem,
} from "@/components/ui/app-shell";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { PageHeader } from "@/components/ui/page-header";
import { EmptyState, ErrorState, LoadingState } from "@/components/ui/states";

const navigationItems: AppShellNavigationItem[] = [
  { label: "Overview", href: "/" },
  { label: "Reports", href: "/reports" },
];

<AppShell navigationItems={navigationItems} brand="My Application">
  <Container sx={{ py: 4 }}>
    <PageHeader
      title="Reports"
      description="Review your recent activity."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Reports" }]}
      actions={<Button variant="contained">Export</Button>}
    />
    <EmptyState
      title="No reports yet"
      description="Reports will appear here when they are available."
    />
    <LoadingState label="Loading reports" rows={4} />
    <ErrorState title="Reports could not be loaded" onRetry={reloadReports} />
  </Container>
</AppShell>;

<ConfirmDialog
  open={isConfirmOpen}
  title="Delete this report?"
  description="This action cannot be undone."
  confirmLabel="Delete"
  loading={isDeleting}
  onConfirm={deleteReport}
  onClose={closeConfirm}
/>;
```

Available props:

| Component       | Props                                                                                                                                                                                                             |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AppShell`      | `children` and `navigationItems` are required. Navigation items have `label`, `href`, and optional `icon`. Optional `brand` replaces the application name; optional `actions` fills the right side of the AppBar. |
| `PageHeader`    | `title` is required; `description`, `breadcrumbs` (`label` and optional `href`), and `actions` are optional. The last breadcrumb is displayed as the current page.                                                |
| `ConfirmDialog` | `open`, `title`, `confirmLabel`, `onConfirm`, and `onClose` are required. Optional props: `description`, `loading` (default `false`), `cancelLabel` (default `Cancel`), and `confirmColor` (default `error`).     |
| `EmptyState`    | `title` is required; optional props: `description`, `icon` (defaults to the Inbox icon), `action`, and `sx`.                                                                                                      |
| `LoadingState`  | Optional props: `label` (default `Loading content`), `rows` (default `3`, minimum of one), and `sx`.                                                                                                              |
| `ErrorState`    | Optional props: `title` (default `Something went wrong`), `description`, `onRetry`, `retryLabel` (default `Try again`), and `sx`. The retry button appears when `onRetry` is provided.                            |

## Shared components

- **Card**: a content wrapper with gap, padding, and a minimum height.
- **MetricCard**: a summary card for a label and value, with optional icon and
  caller-rendered trend content.
- **SearchFilterBar**: a responsive search field, caller-provided filter controls,
  and a reset action. Search and filter state stays with the caller.
- **ActiveFilterChips**: removable chips for active filters, with optional clear-all.
- **DateRangeFilter**: quick date presets and an applied custom calendar date range.
- **CopyButton**: copies text with local success or failure feedback.
- **FormActions**: consistent cancel and submit buttons with configurable labels
  and a loading state for forms.
- **Form**: text fields, selects, autocomplete, date/time pickers, and file input.
  Checkbox, checkbox group, radio group, and switch controls are also included.
  `Validation` variants are used with Formik. File inputs support a button or
  drag-and-drop variant, single or multiple selection, and removing files.
  The button variant matches the medium TextField height by default and accepts
  `size="small"` for compact forms.
- **StatusChip**: a compact status label with caller-selected MUI color and variant.
- **FormDialog**: a controlled dialog shell with content and actions slots.
  The caller owns the form element, submit behavior, and action buttons.
- **Table**: pagination, sorting, loading/error/empty states, child rows,
  column rendering through `header.render`, and optional current-page selection.
- **RowActionMenu**: a compact three-dot menu for actions attached to a table row.
- **BulkActionBar**: shows the number of selected rows, caller actions, and a
  clear-selection action when TableDefault has selected rows.
- **AccountMenu**: a presentational profile menu suitable for `AppShell.actions`;
  the caller provides identity data and handles each action.
- **Chart**: area and pie charts built with MUI X.
- **Tabs**: tab navigation controlled by the caller through a value.
- **Viewer**: a custom MUI Dialog with gallery navigation, zoom from 100% to
  400%, rotation, reset, and dragging when zoomed in. Arrow keys navigate images;
  Escape, the backdrop, and the close button dismiss the dialog. It becomes
  full screen on small screens and handles loading, failed images, and empty
  galleries.
- **Notification**: a message queue powered by `useNotificationStore`. Up to
  three alerts are shown in theme-spaced stacks; additional alerts wait in the
  queue and each visible alert can be dismissed independently.

### Choice controls, status chips, and form dialogs

Import the controlled controls and their Formik variants from the form barrel.
CheckboxGroup and RadioGroup options use the same `{ id, name }` shape as selects.
Checkbox and switch values are booleans; a checkbox group uses an array of option
IDs, while a radio group uses one option ID.

    import {
      CheckboxDefault,
      CheckboxGroupDefault,
      CheckboxGroupValidation,
      CheckboxValidation,
      RadioGroupDefault,
      RadioGroupValidation,
      SwitchDefault,
      SwitchValidation,
    } from "@/components/ui/form";
    import Button from "@mui/material/Button";
    import { FormDialog } from "@/components/ui/form-dialog";
    import { StatusChip } from "@/components/ui/status-chip";

    <CheckboxDefault
      label="Accept terms"
      checked={accepted}
      onChange={(_event, checked) => setAccepted(checked)}
    />
    <CheckboxGroupDefault
      label="Technologies"
      options={technologyOptions}
      value={selectedTechnologies}
      onChange={setSelectedTechnologies}
    />
    <RadioGroupDefault
      label="Visibility"
      options={visibilityOptions}
      value={visibility}
      onChange={setVisibility}
    />
    <SwitchDefault
      label="Email notifications"
      checked={notificationsEnabled}
      onChange={(_event, checked) => setNotificationsEnabled(checked)}
    />
    <StatusChip label="Active" color="success" />
    <FormDialog
      open={dialogOpen}
      title="Edit project"
      onClose={closeDialog}
      actions={<Button onClick={saveProject}>Save</Button>}
    >
      <ProjectFields />
    </FormDialog>

Use CheckboxValidation, CheckboxGroupValidation, RadioGroupValidation, and
SwitchValidation with Formik Field in the same way as the other validation
controls. They read the field value and show Formik errors after the field is
touched. StatusChip defaults to small and outlined; pass color and variant to
match the status presentation needed by the caller. FormDialog defaults to a
full-width small dialog and provides no form or submit lifecycle.

### Search, metric, and form action components

Import these components and their prop types from their UI group barrels:

```tsx
import { FormActions } from "@/components/ui/form-actions";
import { MetricCard } from "@/components/ui/metric-card";
import { SearchFilterBar } from "@/components/ui/search-filter-bar";
import { ActiveFilterChips } from "@/components/ui/active-filter-chips";
import { CopyButton } from "@/components/ui/copy-button";
import {
  DateRangeFilter,
  type DateRangeValue,
} from "@/components/ui/date-range-filter";
```

`SearchFilterBar` is controlled. Its caller updates the search value, renders
filter controls in the `filters` slot, and clears all related state in `onReset`.
It does not connect directly to the filter store or table.

```tsx
<SearchFilterBar
  searchValue={search}
  onSearchChange={setSearch}
  filters={<StatusSelect value={status} onChange={setStatus} />}
  onReset={() => {
    setSearch("");
    setStatus("all");
  }}
/>
```

`MetricCard` accepts a `ReactNode` value, icon, and trend slot so the caller can
choose number formatting, colors, and trend meaning. `FormActions` uses a submit
button and a cancel callback; while loading, it shows MUI's submit indicator and
disables both actions.

```tsx
<MetricCard label="Active users" value="12,480" icon={<PeopleIcon />} trend={<TrendSummary />} />

<form onSubmit={handleSubmit}>
  {/* Form fields */}
  <FormActions onCancel={resetForm} loading={isSubmitting} />
</form>
```

`SearchFilterBar` props: `searchValue` and `onSearchChange` are required, as is
`onReset`. `filters`, `searchLabel` (default `Search`), `searchPlaceholder`,
`resetLabel` (default `Reset`), `disabled`, and `sx` are optional. `MetricCard`
requires `label` and `value`; `icon`, `trend`, and `sx` are optional. `FormActions`
requires `onCancel`; optional props are `submitLabel` (default `Save`),
`cancelLabel` (default `Cancel`), `loading`, `disabled`, and `sx`.

`ActiveFilterChips` accepts controlled `filters` (`{ id, label }[]`) and a
required `onRemove(id)` callback. It hides itself when the list is empty and
shows its `Clear all` button only when `onClearAll` is provided. `clearAllLabel`
and `sx` are optional.

`DateRangeFilter` accepts a controlled `value` (`DateRangeValue | null`) and
`onChange`. Date values are calendar dates formatted as `YYYY-MM-DD`, with no
time or timezone. By default it provides **Last 7 days**, **Last 30 days**,
**This month**, and **Last month** presets; preset ranges use the local calendar
and include today where applicable. Pass `presets` to replace those choices.
Presets apply immediately. Custom dates stay in a draft until **Apply** is
selected; **Cancel** closes without applying the draft, and **Clear** emits
`null`. Apply is disabled until both dates are valid and the start is on or
before the end. Optional props are `label` (default `Date range`), `disabled`,
and `sx`.

`CopyButton` takes required `text` and an optional accessible `label` (default
`Copy to clipboard`), `copiedLabel` (`Copied`), `errorLabel` (`Copy failed`),
`size` (`small`), `disabled`, and `sx`. It uses the browser Clipboard API and
shows a short local tooltip for success or failure without depending on the
notification store.

```tsx
const [range, setRange] = useState<DateRangeValue | null>(null);
const activeFilters = [
  ...(status !== "all" ? [{ id: "status", label: `Status: ${status}` }] : []),
  ...(range
    ? [{ id: "date", label: `${range.startDate} - ${range.endDate}` }]
    : []),
];

<DateRangeFilter value={range} onChange={setRange} />
<ActiveFilterChips
  filters={activeFilters}
  onRemove={(id) => {
    if (id === "status") setStatus("all");
    if (id === "date") setRange(null);
  }}
  onClearAll={() => {
    setStatus("all");
    setRange(null);
  }}
/>
<CopyButton text={String(record.id)} label="Copy record ID" />
```

Open `http://localhost:3000` while the development server is running to preview
the shared UI components. The page includes interactive examples for dialogs,
Formik validation, table sorting and pagination, search and date filtering,
active filter chips, row menus and bulk actions, the profile menu, tabs,
notification stacking, and the image viewer.

### Row menus, bulk selection, and account menu

`MenuActionItem` is shared by both menu components. Each item requires a stable
`id`, `label`, and `onClick` callback. An optional `icon`, `disabled`, or
`destructive` flag controls its presentation and availability. The menu closes
before it invokes the callback. A destructive callback can open `ConfirmDialog`
in the calling page.

```tsx
import Button from "@mui/material/Button";
import { AccountMenu } from "@/components/ui/account-menu";
import { AppShell } from "@/components/ui/app-shell";
import {
  RowActionMenu,
  type MenuActionItem,
} from "@/components/ui/row-action-menu";
import { TableDefault } from "@/components/ui/table";

const rowActions: MenuActionItem[] = [
  { id: "edit", label: "Edit", onClick: editRow },
  {
    id: "delete",
    label: "Delete",
    destructive: true,
    onClick: requestDeleteConfirmation,
  },
];

<TableDefault
  header={headers}
  data={pageData}
  isLoading={false}
  isError={false}
  selectable
  getRowId={(row) => row.uuid}
  action={(row) => <RowActionMenu actions={rowActionsFor(row)} />}
  renderBulkActions={(selectedRows, clearSelection) => (
    <Button onClick={() => applyBulkChange(selectedRows, clearSelection)}>
      Update selected
    </Button>
  )}
/>

<AppShell
  navigationItems={navigationItems}
  actions={
    <AccountMenu
      displayName="Alex Morgan"
      secondaryLabel="alex@example.com"
      avatarUrl="/avatars/alex.png"
      actions={accountActions}
    />
  }
>
  {children}
</AppShell>;
```

With `selectable`, TableDefault adds a checkbox column and selects only
top-level data rows with stable IDs on the current page. A row's `id` is used
first; `getRowId` supplies an ID when `id` is absent. Rows without either ID,
child rows, and the optional total row cannot be selected. The header checkbox
selects the current page only. Selection resets when the page, response key, or
set of visible row IDs changes. `renderBulkActions(selectedRows, clearSelection)`
is rendered in a `BulkActionBar` above the table rows whenever selection is not
empty. The callback and `clearSelection` are owned by the calling page.

`AccountMenu` shows a fallback initial when `avatarUrl` is omitted or the image
cannot be loaded. Its callbacks do not perform authentication or navigation;
the caller connects them to the app's own profile, logout, or route behavior.

Shared UI components use MUI defaults and semantic theme values for colors,
typography, spacing, and layering. Customize their shared appearance in
`src/config/theme.ts`; component styles should stay focused on layout and
behavior.

### File inputs

Import `UploadDefault`, `UploadValidation`, `UploadDropzoneDefault`, and
`UploadDropzoneValidation` from `@/components/ui/form` (or its `upload` barrel).
Both visual variants share the same selection behavior and use theme colors,
spacing, and typography. The dropzone can also be opened with Enter or Space
and works with the file picker on touch devices.

Single selection is the default: `value` and `onChange` use `File | null`.
With `multiple`, they use `File[]`, with an empty array representing no files.
Multiple selections add files to the current list and skip duplicates with the
same name, size, MIME type, and modification time. Single selection replaces the
previous file; if several files are dropped, the first accepted file is used.
Users can remove individual files or clear the whole selection.

```tsx
import { useState } from "react";
import { Field, Form, Formik } from "formik";
import {
  UploadDefault,
  UploadDropzoneDefault,
  UploadDropzoneValidation,
} from "@/components/ui/form";

function FileInputs() {
  const [file, setFile] = useState<File | null>(null);
  const [files, setFiles] = useState<File[]>([]);

  return (
    <>
      <UploadDefault
        name="attachment"
        label="Attachment"
        accept="image/*,.pdf"
        value={file}
        onChange={setFile}
      />
      <UploadDropzoneDefault
        name="attachments"
        label="Attachments"
        accept="image/*,.pdf"
        multiple
        value={files}
        onChange={setFiles}
      />
      <Formik
        initialValues={{ documents: [] as File[] }}
        onSubmit={(values) => console.log(values.documents)}
      >
        <Form>
          <Field
            name="documents"
            component={UploadDropzoneValidation}
            accept=".pdf"
            multiple
            fullWidth
          />
        </Form>
      </Formik>
    </>
  );
}
```

| Prop                  | Behavior                                                                                                                                                                                                            |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                | Required for default variants; Formik variants use the field name.                                                                                                                                                  |
| `accept`              | Optional comma-separated file extensions or MIME types, including wildcards such as `image/*`. Omit to allow all file types.                                                                                        |
| `multiple`            | Defaults to `false`. Use `true` for `File[]` selection. Initialize Formik values with `[]` for multiple mode or `null` for single mode.                                                                             |
| `value`, `onChange`   | Control default variants. Omit `value` to keep selection inside the component; `onChange` still reports changes. A controlled field without `onChange` is disabled. Formik variants manage these through the field. |
| `label`, `helperText` | Optional visible label and helper text.                                                                                                                                                                             |
| `size`                | `medium` (default) or `small`; button fields are 56px or 40px tall. The dropzone uses a larger drop target.                                                                                                         |
| `disabled`            | Prevents browsing, dropping, and removing files.                                                                                                                                                                    |
| `fullWidth`           | Defaults to `true` for default variants and `false` for Formik variants.                                                                                                                                            |
| `error`, `touched`    | Default variants show caller validation when touched. Formik variants read errors and touched state from Formik.                                                                                                    |

Both browsing and dropping check `accept`. Rejected files show an inline error;
accepted files from the same selection are retained. When MIME types are missing,
include extensions in `accept` (for example, `image/*,.png,.jpg`) to allow those
files by extension. These components only select local files; callers handle
uploading, size/count limits, and server validation.

The image viewer is controlled through `open` and `onClose`. Provide `images`
with a required `src` and optional `alt` and `title`. `initialIndex` selects the
starting image (zero-based, default `0`). Zoom and rotation reset when switching
images or reopening the viewer; 100% means the image is fitted to the viewport
without enlarging it beyond its natural dimensions.

```tsx
import ImageViewer from "@/components/ui/ImageViewer";

<ImageViewer
  images={[
    { src: "/photo.jpg", alt: "Mountain landscape", title: "Landscape" },
    { src: "/detail.jpg", alt: "Detail of the landscape" },
  ]}
  open={viewerOpen}
  initialIndex={0}
  onClose={() => setViewerOpen(false)}
/>;
```

The table accepts `PaginatedResponse<T>` with `list`, `currentPage`,
`dataPerPage`, `totalData`, and `totalPage`. Page numbers start at 1.
`header.render(row)` applies to both parent and child rows. Use this callback
to display images, badges, or custom values; the table does not assume any
business-specific fields. `action(row)` returns cell content for the `action`
column. `enableTotal` treats the last row as a total row.

Sorting and pagination update the store; callers are responsible for fetching
or filtering data based on that state. `usePageFilter` sets defaults per route,
preserves state on the same route, and resets the page number to its default
when filters change. Filters and pagination are stored in localStorage; modal
and notification state stays in memory.

## Dependencies

Runtime: Next.js/React, MUI/Emotion, MUI X Charts/Date Pickers, Day.js,
Formik, and Zustand. Tooling: TypeScript, ESLint, and Prettier.

Next.js and eslint-config-next use the same version. TypeScript 6 and ESLint 9
were selected to meet the lint plugin's compatibility requirements. The
lockfile records resolved versions for consistent installs.

`pnpm-workspace.yaml` only allows the required dependency build scripts
(`sharp` and `unrs-resolver`). Update this list if you add a package that
requires a build script.
