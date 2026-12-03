import { Fragment, useMemo, useState, type ReactNode } from "react";
import Alert from "@mui/material/Alert";
import Checkbox from "@mui/material/Checkbox";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Skeleton from "@mui/material/Skeleton";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUp from "@mui/icons-material/KeyboardArrowUp";
import { BulkActionBar } from "@/components/ui/bulk-action-bar";
import { useFilterStore } from "@/stores/useFilter";
import { usePaginationStore } from "@/stores/usePagination";
import type { TableHeader, TableProps } from "./Table.types";

type RowId = string | number;
type SelectionState = { scope: string; ids: Set<string> };

const EMPTY_SELECTION: ReadonlySet<string> = new Set();

function selectionKey(id: RowId) {
  return `${typeof id}:${String(id)}`;
}

export function TableDefault<
  T extends { id?: string | number; children?: T[] },
>({
  header,
  data,
  isLoading,
  isError,
  action,
  enableTotal,
  disablePagination,
  selectable = false,
  getRowId,
  renderBulkActions,
}: TableProps<T>) {
  const { filter, setFilter } = useFilterStore();
  const { pagination, setPagination } = usePaginationStore();
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});
  const { list, currentPage, dataPerPage, totalData } = data;

  const resolveRowId = (row: T) => row.id ?? getRowId?.(row);

  const selectableRows = useMemo(() => {
    if (!selectable) return [];

    return list.flatMap((row, rowIndex) => {
      if (enableTotal && rowIndex === list.length - 1) return [];
      const id = row.id ?? getRowId?.(row);
      return id === undefined ? [] : [{ row, id, key: selectionKey(id) }];
    });
  }, [enableTotal, getRowId, list, selectable]);

  const selectionScope = JSON.stringify([
    currentPage,
    data.key ?? null,
    [...new Set(selectableRows.map(({ key }) => key))].sort(),
  ]);
  const [selection, setSelection] = useState<SelectionState>(() => ({
    scope: selectionScope,
    ids: new Set(),
  }));

  if (selection.scope !== selectionScope) {
    setSelection({ scope: selectionScope, ids: new Set() });
  }

  const selectedIds =
    selection.scope === selectionScope ? selection.ids : EMPTY_SELECTION;
  const selectedRows =
    isLoading || isError
      ? []
      : selectableRows
          .filter(({ key }) => selectedIds.has(key))
          .map(({ row }) => row);
  const allRowsSelected =
    selectableRows.length > 0 &&
    selectableRows.every(({ key }) => selectedIds.has(key));
  const someRowsSelected = selectedRows.length > 0 && !allRowsSelected;

  const toggleRowSelection = (key: string, checked: boolean) => {
    setSelection((current) => {
      const nextIds =
        current.scope === selectionScope
          ? new Set(current.ids)
          : new Set<string>();
      if (checked) nextIds.add(key);
      else nextIds.delete(key);
      return { scope: selectionScope, ids: nextIds };
    });
  };

  const togglePageSelection = (checked: boolean) => {
    setSelection({
      scope: selectionScope,
      ids: checked ? new Set(selectableRows.map(({ key }) => key)) : new Set(),
    });
  };

  const clearSelection = () => {
    setSelection({ scope: selectionScope, ids: new Set() });
  };

  const toggleExpanded = (id: string | number) => {
    setExpandedRows((rows) => ({ ...rows, [id]: !rows[id] }));
  };

  const renderCell = (
    column: TableHeader<T>,
    row: T,
    rowIndex: number,
    id: string | number,
    isChild = false,
    isTotal = false,
    columnIndex = 0,
  ): ReactNode => {
    if (column.render) return column.render(row);
    if (isTotal) {
      if (columnIndex === 0) return "Total";
      if (column.key === "expand" || column.key === "action") return null;
    }
    if (column.key === "expand") {
      return !isChild && row.children?.length ? (
        <IconButton
          size="small"
          aria-label={expandedRows[id] ? "Collapse row" : "Expand row"}
          onClick={() => toggleExpanded(id)}
        >
          {expandedRows[id] ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
        </IconButton>
      ) : null;
    }
    if (column.key === "action") return action?.(row);
    if (column.key === "no") {
      return isChild ? null : (currentPage - 1) * dataPerPage + rowIndex + 1;
    }
    return String(row[column.key] ?? "");
  };

  return (
    <Paper variant="outlined">
      {selectedRows.length > 0 && (
        <BulkActionBar
          selectedCount={selectedRows.length}
          onClear={clearSelection}
          actions={renderBulkActions?.(selectedRows, clearSelection)}
        />
      )}
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {selectable && (
                <TableCell padding="checkbox" sx={{ width: 48 }}>
                  <Checkbox
                    size="small"
                    checked={allRowsSelected}
                    indeterminate={someRowsSelected}
                    disabled={
                      selectableRows.length === 0 || isLoading || isError
                    }
                    onChange={(_event, checked) => togglePageSelection(checked)}
                    slotProps={{
                      input: { "aria-label": "Select all visible rows" },
                    }}
                  />
                </TableCell>
              )}
              {header.map((column) => (
                <TableCell
                  key={String(column.key)}
                  align={column.align ?? "left"}
                  sx={{ width: column.width }}
                >
                  {column.sort ? (
                    <TableSortLabel
                      active={filter.column === column.key}
                      direction={filter.direction ?? "asc"}
                      onClick={() =>
                        setFilter({
                          column: String(column.key),
                          direction:
                            filter.column === column.key &&
                            filter.direction === "asc"
                              ? "desc"
                              : "asc",
                        })
                      }
                    >
                      {column.label}
                    </TableSortLabel>
                  ) : (
                    column.label
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              Array.from({ length: pagination.limit }, (_, index) => (
                <TableRow key={index}>
                  {selectable && (
                    <TableCell padding="checkbox">
                      <Checkbox size="small" disabled />
                    </TableCell>
                  )}
                  {header.map((column) => (
                    <TableCell key={String(column.key)}>
                      <Skeleton />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : isError ? (
              <TableRow>
                <TableCell colSpan={header.length + (selectable ? 1 : 0)}>
                  <Alert severity="error">
                    An error occurred while loading data
                  </Alert>
                </TableCell>
              </TableRow>
            ) : list.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={header.length + (selectable ? 1 : 0)}
                  align="center"
                >
                  No data available
                </TableCell>
              </TableRow>
            ) : (
              list.map((row, rowIndex) => {
                const rowId = resolveRowId(row);
                const id = rowId ?? rowIndex;
                const selectionId =
                  rowId === undefined ? undefined : selectionKey(rowId);
                const isTotal = Boolean(
                  enableTotal && rowIndex === list.length - 1,
                );
                const hasChildren = Boolean(row.children?.length);
                return (
                  <Fragment key={id}>
                    <TableRow
                      hover={!isTotal}
                      aria-expanded={
                        hasChildren && !isTotal
                          ? Boolean(expandedRows[id])
                          : undefined
                      }
                      sx={isTotal ? { bgcolor: "action.hover" } : undefined}
                    >
                      {selectable && (
                        <TableCell padding="checkbox">
                          {!isTotal && selectionId !== undefined && (
                            <Checkbox
                              size="small"
                              checked={selectedIds.has(selectionId)}
                              disabled={isLoading || isError}
                              onChange={(_event, checked) =>
                                toggleRowSelection(selectionId, checked)
                              }
                              slotProps={{
                                input: {
                                  "aria-label": `Select row ${String(id)}`,
                                },
                              }}
                            />
                          )}
                        </TableCell>
                      )}
                      {header.map((column, columnIndex) => (
                        <TableCell
                          key={String(column.key)}
                          align={column.align ?? "left"}
                          sx={
                            isTotal
                              ? { fontWeight: "fontWeightBold" }
                              : undefined
                          }
                        >
                          {renderCell(
                            column,
                            row,
                            rowIndex,
                            id,
                            false,
                            isTotal,
                            columnIndex,
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                    {!isTotal &&
                      expandedRows[id] &&
                      row.children?.map((child, childIndex) => (
                        <TableRow
                          key={child.id ?? childIndex}
                          aria-label={`Child row of ${id}`}
                          sx={{ bgcolor: "action.hover" }}
                        >
                          {selectable && <TableCell padding="checkbox" />}
                          {header.map((column) => (
                            <TableCell
                              key={String(column.key)}
                              align={column.align ?? "left"}
                            >
                              {renderCell(column, child, childIndex, id, true)}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                  </Fragment>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {!disablePagination && !isLoading && !isError && totalData > 0 && (
        <TablePagination
          component="div"
          rowsPerPageOptions={[10, 25, 50, 100]}
          page={currentPage - 1}
          count={totalData}
          rowsPerPage={dataPerPage}
          onPageChange={(_event, page) => setPagination({ page: page + 1 })}
          onRowsPerPageChange={(event) =>
            setPagination({ page: 1, limit: Number(event.target.value) })
          }
        />
      )}
    </Paper>
  );
}
