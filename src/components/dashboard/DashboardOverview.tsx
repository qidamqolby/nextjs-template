import Inventory2Outlined from "@mui/icons-material/Inventory2Outlined";
import ModeCommentOutlined from "@mui/icons-material/ModeCommentOutlined";
import PaidOutlined from "@mui/icons-material/PaidOutlined";
import ShoppingCartOutlined from "@mui/icons-material/ShoppingCartOutlined";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import NextLink from "next/link";
import { AreaChart, PieChart } from "@/components/ui/chart";
import { CardDefault } from "@/components/ui/card";
import { MetricCard } from "@/components/ui/metric-card";
import { PageHeader } from "@/components/ui/page-header";
import { StatusChip } from "@/components/ui/status-chip";
import { TableDefault, type TableHeader } from "@/components/ui/table";
import {
  type DashboardOrder,
  type DashboardOrderStatus,
} from "@/components/dashboard/dashboardDemoData";
import { useDashboardDemoStore } from "@/stores/useDashboardDemoStore";
import type { PaginatedResponse } from "@/types/response";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const orderStatusColors: Record<
  DashboardOrderStatus,
  "default" | "error" | "info" | "success" | "warning"
> = {
  Processing: "info",
  Completed: "success",
  "On hold": "warning",
  "Pending payment": "default",
  Cancelled: "error",
};

const recentOrderHeaders: TableHeader<DashboardOrder>[] = [
  {
    key: "number",
    label: "Order",
    render: (row) => (
      <Typography variant="body2" fontWeight={600}>
        {row.number}
      </Typography>
    ),
  },
  { key: "customer", label: "Customer" },
  { key: "createdAt", label: "Date" },
  {
    key: "total",
    label: "Total",
    align: "right",
    render: (row) => currency.format(row.total),
  },
  {
    key: "status",
    label: "Status",
    render: (row) => (
      <StatusChip label={row.status} color={orderStatusColors[row.status]} />
    ),
  },
];

const orderStatusLabels: DashboardOrderStatus[] = [
  "Completed",
  "Processing",
  "On hold",
  "Pending payment",
  "Cancelled",
];

const recentActivity = [
  {
    primary: "Order #1048 was placed",
    secondary: "Olivia Rhye · 12 minutes ago",
  },
  {
    primary: "A product is low on stock",
    secondary: "Ceramic Mug · 38 minutes ago",
  },
  {
    primary: "A comment needs review",
    secondary: "On “Summer collection” · 1 hour ago",
  },
];

export function DashboardOverview() {
  const orders = useDashboardDemoStore((state) => state.orders);
  const products = useDashboardDemoStore((state) => state.products);
  const salesOrders = orders.filter(
    (order) =>
      order.status !== "Pending payment" && order.status !== "Cancelled",
  );
  const totalSales = salesOrders.reduce(
    (total, order) => total + order.total,
    0,
  );
  const lowStockCount = products.filter((product) => product.stock <= 5).length;
  const processingCount = orders.filter(
    (order) => order.status === "Processing",
  ).length;
  const orderStatusValues = orderStatusLabels.map(
    (status) => orders.filter((order) => order.status === status).length,
  );
  const salesByDate = salesOrders.reduce<Record<string, number>>(
    (totals, order) => {
      totals[order.createdAt] = (totals[order.createdAt] ?? 0) + order.total;
      return totals;
    },
    {},
  );
  const salesCategories = Object.keys(salesByDate).reverse();
  const salesSeries = [
    {
      name: "Sales",
      data: salesCategories.map((date) => salesByDate[date]),
    },
  ];
  const recentOrderRows = orders.slice(0, 5);
  const recentOrderPage: PaginatedResponse<DashboardOrder> = {
    key: "dashboard-recent-orders",
    list: recentOrderRows,
    currentPage: 1,
    dataPerPage: recentOrderRows.length,
    totalData: recentOrderRows.length,
    totalPage: 1,
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <PageHeader
          title="Dashboard overview"
          description="Sample data for store and site activity."
          breadcrumbs={[{ label: "Dashboard" }]}
          actions={
            <Button component={NextLink} href="/" variant="outlined">
              Component preview
            </Button>
          }
        />

        <Box
          component="section"
          aria-label="Store and site summary"
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              sm: "repeat(2, minmax(0, 1fr))",
              xl: "repeat(4, minmax(0, 1fr))",
            },
            gap: 2,
          }}
        >
          <MetricCard
            label="Total sales"
            value={currency.format(totalSales)}
            icon={<PaidOutlined />}
            trend={
              <Stack
                direction="row"
                spacing={0.5}
                sx={{ alignItems: "center" }}
              >
                <Typography variant="body2" color="text.secondary">
                  Sample data
                </Typography>
              </Stack>
            }
          />
          <MetricCard
            label="Orders"
            value={String(orders.length)}
            icon={<ShoppingCartOutlined />}
            trend={
              <Typography variant="body2" color="text.secondary">
                {processingCount} awaiting fulfillment
              </Typography>
            }
          />
          <MetricCard
            label="Low stock products"
            value={String(lowStockCount)}
            icon={<Inventory2Outlined />}
            trend={
              <Typography variant="body2" color="warning.main">
                {lowStockCount} product{lowStockCount === 1 ? "" : "s"} at 5
                units or less
              </Typography>
            }
          />
          <MetricCard
            label="Comments to review"
            value="8"
            icon={<ModeCommentOutlined />}
            trend={
              <Typography variant="body2" color="text.secondary">
                3 received today
              </Typography>
            }
          />
        </Box>

        <Box
          component="section"
          aria-label="Sales and order reports"
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              lg: "minmax(0, 2fr) minmax(280px, 1fr)",
            },
            gap: 2,
          }}
        >
          <CardDefault minHeight={380}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={0.5}
              sx={{ justifyContent: "space-between" }}
            >
              <Typography component="h2" variant="h6">
                Sales over time
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Recent sample orders
              </Typography>
            </Stack>
            <AreaChart
              categories={salesCategories}
              series={salesSeries}
              height={300}
            />
          </CardDefault>

          <CardDefault minHeight={380}>
            <Stack spacing={0.5}>
              <Typography component="h2" variant="h6">
                Order status
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {orders.length} sample orders
              </Typography>
            </Stack>
            <PieChart
              label={orderStatusLabels}
              series={orderStatusValues}
              height={300}
            />
          </CardDefault>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              lg: "minmax(0, 2fr) minmax(280px, 1fr)",
            },
            gap: 2,
            alignItems: "start",
          }}
        >
          <Stack
            component="section"
            spacing={1.5}
            aria-labelledby="recent-orders-title"
          >
            <Typography id="recent-orders-title" component="h2" variant="h6">
              Recent orders
            </Typography>
            <TableDefault
              header={recentOrderHeaders}
              data={recentOrderPage}
              isLoading={false}
              isError={false}
              disablePagination
            />
          </Stack>

          <CardDefault>
            <Typography component="h2" variant="h6">
              Recent activity
            </Typography>
            <List disablePadding>
              {recentActivity.map((activity, index) => (
                <ListItem
                  key={activity.primary}
                  divider={index < recentActivity.length - 1}
                  disableGutters
                  alignItems="flex-start"
                >
                  <ListItemIcon sx={{ minWidth: 0, mr: 1.5, mt: 0.25 }}>
                    {index === 0 ? (
                      <ShoppingCartOutlined color="action" fontSize="small" />
                    ) : index === 1 ? (
                      <Inventory2Outlined color="action" fontSize="small" />
                    ) : (
                      <ModeCommentOutlined color="action" fontSize="small" />
                    )}
                  </ListItemIcon>
                  <ListItemText
                    primary={activity.primary}
                    secondary={activity.secondary}
                    slotProps={{
                      primary: { variant: "body2" },
                      secondary: { variant: "caption" },
                    }}
                  />
                </ListItem>
              ))}
            </List>
          </CardDefault>
        </Box>
      </Stack>
    </Container>
  );
}
