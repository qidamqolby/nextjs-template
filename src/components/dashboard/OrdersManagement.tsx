import { useMemo, useState } from "react";
import DoneAllOutlined from "@mui/icons-material/DoneAllOutlined";
import VisibilityOutlined from "@mui/icons-material/VisibilityOutlined";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { FormDialog } from "@/components/ui/form-dialog";
import { PageHeader } from "@/components/ui/page-header";
import { RowActionMenu } from "@/components/ui/row-action-menu";
import { SearchFilterBar } from "@/components/ui/search-filter-bar";
import { StatusChip } from "@/components/ui/status-chip";
import { TableDefault, type TableHeader } from "@/components/ui/table";
import type { DashboardOrder, DashboardOrderStatus } from "./dashboardDemoData";
import { useDashboardDemoStore } from "@/stores/useDashboardDemoStore";
import type { PaginatedResponse } from "@/types/response";

const rowsPerPage = 5;
const orderStatuses: DashboardOrderStatus[] = [
  "Pending payment",
  "Processing",
  "On hold",
  "Completed",
  "Cancelled",
];
const statusColors: Record<
  DashboardOrderStatus,
  "default" | "error" | "info" | "success" | "warning"
> = {
  "Pending payment": "default",
  Processing: "info",
  "On hold": "warning",
  Completed: "success",
  Cancelled: "error",
};
const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

export function OrdersManagement() {
  const orders = useDashboardDemoStore((state) => state.orders);
  const updateOrderStatus = useDashboardDemoStore(
    (state) => state.updateOrderStatus,
  );
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "All" | DashboardOrderStatus
  >("All");
  const [page, setPage] = useState(1);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const filteredOrders = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return orders.filter((order) => {
      const searchableText = [order.number, order.customer, order.email]
        .join(" ")
        .toLowerCase();
      const matchesQuery =
        normalizedQuery.length === 0 ||
        searchableText.includes(normalizedQuery);
      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [orders, query, statusFilter]);

  const pageCount = Math.max(1, Math.ceil(filteredOrders.length / rowsPerPage));
  const currentPage = Math.min(page, pageCount);
  const pageRows = filteredOrders.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage,
  );
  const tableData: PaginatedResponse<DashboardOrder> = {
    key: "dashboard-orders",
    list: pageRows,
    currentPage,
    dataPerPage: rowsPerPage,
    totalData: filteredOrders.length,
    totalPage: pageCount,
  };
  const selectedOrder = orders.find((order) => order.id === selectedOrderId);

  const headers: TableHeader<DashboardOrder>[] = [
    {
      key: "number",
      label: "Order",
      render: (order) => (
        <Button
          size="small"
          onClick={() => setSelectedOrderId(order.id)}
          sx={{ minWidth: 0, px: 0, fontWeight: 600 }}
        >
          {order.number}
        </Button>
      ),
    },
    { key: "customer", label: "Customer" },
    { key: "createdAt", label: "Date" },
    {
      key: "total",
      label: "Total",
      align: "right",
      render: (order) => currency.format(order.total),
    },
    {
      key: "status",
      label: "Status",
      render: (order) => (
        <StatusChip label={order.status} color={statusColors[order.status]} />
      ),
    },
    { key: "action", label: "Actions", align: "right" },
  ];

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Stack spacing={3}>
        <PageHeader
          title="Orders"
          description="Review order status and sample customer details."
          breadcrumbs={[
            { label: "Dashboard", href: "/dashboard" },
            { label: "Orders" },
          ]}
        />

        <SearchFilterBar
          searchValue={query}
          searchLabel="Search orders"
          searchPlaceholder="Order number, customer, or email"
          onSearchChange={(value) => {
            setQuery(value);
            setPage(1);
          }}
          filters={
            <TextField
              select
              size="small"
              label="Status"
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(
                  event.target.value as "All" | DashboardOrderStatus,
                );
                setPage(1);
              }}
              sx={{ minWidth: 180 }}
            >
              <MenuItem value="All">All statuses</MenuItem>
              {orderStatuses.map((status) => (
                <MenuItem key={status} value={status}>
                  {status}
                </MenuItem>
              ))}
            </TextField>
          }
          onReset={() => {
            setQuery("");
            setStatusFilter("All");
            setPage(1);
          }}
        />

        <TableDefault
          header={headers}
          data={tableData}
          isLoading={false}
          isError={false}
          disablePagination
          selectable
          action={(order) => (
            <RowActionMenu
              label="Order actions"
              actions={[
                {
                  id: "view",
                  label: "View order",
                  icon: <VisibilityOutlined fontSize="small" />,
                  onClick: () => setSelectedOrderId(order.id),
                },
                {
                  id: "complete",
                  label: "Mark completed",
                  icon: <DoneAllOutlined fontSize="small" />,
                  disabled: order.status === "Completed",
                  onClick: () => updateOrderStatus(order.id, "Completed"),
                },
              ]}
            />
          )}
          renderBulkActions={(selectedRows, clearSelection) => (
            <Button
              size="small"
              variant="outlined"
              onClick={() => {
                selectedRows.forEach((order) =>
                  updateOrderStatus(order.id, "Completed"),
                );
                clearSelection();
              }}
            >
              Mark selected completed
            </Button>
          )}
        />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{ alignItems: { sm: "center" }, justifyContent: "space-between" }}
        >
          <Typography variant="body2" color="text.secondary">
            Showing{" "}
            {filteredOrders.length === 0
              ? 0
              : (currentPage - 1) * rowsPerPage + 1}
            {"–"}
            {Math.min(currentPage * rowsPerPage, filteredOrders.length)} of{" "}
            {filteredOrders.length} orders
          </Typography>
          {pageCount > 1 && (
            <Pagination
              page={currentPage}
              count={pageCount}
              onChange={(_event, nextPage) => setPage(nextPage)}
              color="primary"
            />
          )}
        </Stack>
      </Stack>

      <FormDialog
        open={selectedOrder !== undefined}
        title={
          selectedOrder ? "Order " + selectedOrder.number : "Order details"
        }
        onClose={() => setSelectedOrderId(null)}
        actions={
          <Button onClick={() => setSelectedOrderId(null)}>Close</Button>
        }
      >
        {selectedOrder && (
          <Stack spacing={1.5} sx={{ pt: 1 }}>
            <Typography variant="subtitle2">Customer</Typography>
            <Typography variant="body2">{selectedOrder.customer}</Typography>
            <Typography variant="body2" color="text.secondary">
              {selectedOrder.email}
            </Typography>
            <Typography variant="subtitle2">Order summary</Typography>
            <Typography variant="body2">
              {selectedOrder.items} items · {selectedOrder.createdAt}
            </Typography>
            <Stack
              direction="row"
              spacing={1}
              sx={{ alignItems: "center", justifyContent: "space-between" }}
            >
              <StatusChip
                label={selectedOrder.status}
                color={statusColors[selectedOrder.status]}
              />
              <Typography variant="h6">
                {currency.format(selectedOrder.total)}
              </Typography>
            </Stack>
          </Stack>
        )}
      </FormDialog>
    </Box>
  );
}
