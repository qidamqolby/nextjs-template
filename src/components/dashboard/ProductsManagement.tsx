import { useMemo, useState } from "react";
import AddOutlined from "@mui/icons-material/AddOutlined";
import EditOutlined from "@mui/icons-material/EditOutlined";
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
import type {
  DashboardProduct,
  DashboardProductStatus,
} from "./dashboardDemoData";
import { useDashboardDemoStore } from "@/stores/useDashboardDemoStore";
import type { PaginatedResponse } from "@/types/response";

type ProductFormState = {
  name: string;
  sku: string;
  category: string;
  price: string;
  stock: string;
  status: DashboardProductStatus;
};

const rowsPerPage = 5;
const categories = ["Accessories", "Apparel", "Home", "Stationery"];
const emptyProductForm: ProductFormState = {
  name: "",
  sku: "",
  category: "Accessories",
  price: "",
  stock: "0",
  status: "Draft",
};
const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

export function ProductsManagement() {
  const products = useDashboardDemoStore((state) => state.products);
  const addProduct = useDashboardDemoStore((state) => state.addProduct);
  const updateProduct = useDashboardDemoStore((state) => state.updateProduct);
  const setProductsStock = useDashboardDemoStore(
    (state) => state.setProductsStock,
  );
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "All" | DashboardProductStatus
  >("All");
  const [page, setPage] = useState(1);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductFormState>(emptyProductForm);
  const [saveAttempted, setSaveAttempted] = useState(false);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products.filter((product) => {
      const searchableText = [product.name, product.sku, product.category]
        .join(" ")
        .toLowerCase();
      const matchesQuery =
        normalizedQuery.length === 0 ||
        searchableText.includes(normalizedQuery);
      const matchesStatus =
        statusFilter === "All" || product.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [products, query, statusFilter]);

  const pageCount = Math.max(
    1,
    Math.ceil(filteredProducts.length / rowsPerPage),
  );
  const currentPage = Math.min(page, pageCount);
  const pageRows = filteredProducts.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage,
  );
  const tableData: PaginatedResponse<DashboardProduct> = {
    key: "dashboard-products",
    list: pageRows,
    currentPage,
    dataPerPage: rowsPerPage,
    totalData: filteredProducts.length,
    totalPage: pageCount,
  };

  const openCreateDialog = () => {
    setEditingId(null);
    setForm(emptyProductForm);
    setSaveAttempted(false);
    setDialogOpen(true);
  };

  const openEditDialog = (product: DashboardProduct) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      sku: product.sku,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      status: product.status,
    });
    setSaveAttempted(false);
    setDialogOpen(true);
  };

  const closeDialog = () => setDialogOpen(false);

  const canSave =
    form.name.trim().length > 0 &&
    form.sku.trim().length > 0 &&
    form.price.trim().length > 0 &&
    Number.isFinite(Number(form.price)) &&
    Number(form.price) >= 0 &&
    form.stock.trim().length > 0 &&
    Number.isInteger(Number(form.stock)) &&
    Number(form.stock) >= 0;

  const saveProduct = () => {
    setSaveAttempted(true);
    if (!canSave) return;

    const product: DashboardProduct = {
      id: editingId ?? "",
      name: form.name.trim(),
      sku: form.sku.trim(),
      category: form.category,
      price: Number(form.price),
      stock: Number(form.stock),
      status: form.status,
    };

    if (editingId) updateProduct(product);
    else {
      addProduct({
        name: product.name,
        sku: product.sku,
        category: product.category,
        price: product.price,
        stock: product.stock,
        status: product.status,
      });
    }

    setPage(1);
    closeDialog();
  };

  const headers: TableHeader<DashboardProduct>[] = [
    {
      key: "name",
      label: "Product",
      render: (product) => (
        <Stack spacing={0.25}>
          <Typography variant="body2" fontWeight={600}>
            {product.name}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            SKU: {product.sku}
          </Typography>
        </Stack>
      ),
    },
    { key: "category", label: "Category" },
    {
      key: "price",
      label: "Price",
      align: "right",
      render: (product) => currency.format(product.price),
    },
    {
      key: "stock",
      label: "Stock",
      render: (product) => (
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={0.75}
          sx={{ alignItems: { sm: "center" } }}
        >
          <Typography variant="body2">{product.stock} units</Typography>
          {product.stock === 0 ? (
            <StatusChip label="Out of stock" color="error" />
          ) : product.stock <= 5 ? (
            <StatusChip label="Low stock" color="warning" />
          ) : null}
        </Stack>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (product) => (
        <StatusChip
          label={product.status}
          color={product.status === "Published" ? "success" : "default"}
        />
      ),
    },
    { key: "action", label: "Actions", align: "right" },
  ];

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Stack spacing={3}>
        <PageHeader
          title="Products"
          description="Browse and edit the sample product catalog."
          breadcrumbs={[
            { label: "Dashboard", href: "/dashboard" },
            { label: "Products" },
          ]}
          actions={
            <Button
              startIcon={<AddOutlined />}
              variant="contained"
              onClick={openCreateDialog}
            >
              Add product
            </Button>
          }
        />

        <SearchFilterBar
          searchValue={query}
          searchLabel="Search products"
          searchPlaceholder="Product name, SKU, or category"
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
                  event.target.value as "All" | DashboardProductStatus,
                );
                setPage(1);
              }}
              sx={{ minWidth: 150 }}
            >
              <MenuItem value="All">All statuses</MenuItem>
              <MenuItem value="Published">Published</MenuItem>
              <MenuItem value="Draft">Draft</MenuItem>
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
          action={(product) => (
            <RowActionMenu
              label="Product actions"
              actions={[
                {
                  id: "edit",
                  label: "Edit product",
                  icon: <EditOutlined fontSize="small" />,
                  onClick: () => openEditDialog(product),
                },
              ]}
            />
          )}
          renderBulkActions={(selectedProducts, clearSelection) => (
            <Button
              size="small"
              variant="outlined"
              onClick={() => {
                setProductsStock(
                  selectedProducts.map((product) => product.id),
                  10,
                );
                clearSelection();
              }}
            >
              Restock selected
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
            {filteredProducts.length === 0
              ? 0
              : (currentPage - 1) * rowsPerPage + 1}
            {"–"}
            {Math.min(
              currentPage * rowsPerPage,
              filteredProducts.length,
            )} of {filteredProducts.length} products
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
        open={dialogOpen}
        title={editingId ? "Edit product" : "Add product"}
        onClose={closeDialog}
        actions={
          <>
            <Button onClick={closeDialog}>Cancel</Button>
            <Button variant="contained" onClick={saveProduct}>
              Save product
            </Button>
          </>
        }
      >
        <Stack spacing={2} sx={{ pt: 1 }}>
          <TextField
            autoFocus
            label="Product name"
            value={form.name}
            error={saveAttempted && form.name.trim().length === 0}
            helperText={
              saveAttempted && form.name.trim().length === 0
                ? "Enter a product name."
                : undefined
            }
            onChange={(event) =>
              setForm((current) => ({ ...current, name: event.target.value }))
            }
          />
          <TextField
            label="SKU"
            value={form.sku}
            error={saveAttempted && form.sku.trim().length === 0}
            helperText={
              saveAttempted && form.sku.trim().length === 0
                ? "Enter a SKU."
                : undefined
            }
            onChange={(event) =>
              setForm((current) => ({ ...current, sku: event.target.value }))
            }
          />
          <TextField
            select
            label="Category"
            value={form.category}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                category: event.target.value,
              }))
            }
          >
            {categories.map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </TextField>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              fullWidth
              type="number"
              label="Price"
              value={form.price}
              error={
                saveAttempted &&
                (form.price.trim().length === 0 ||
                  !Number.isFinite(Number(form.price)) ||
                  Number(form.price) < 0)
              }
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  price: event.target.value,
                }))
              }
              slotProps={{ htmlInput: { min: 0, step: "0.01" } }}
            />
            <TextField
              fullWidth
              type="number"
              label="Stock quantity"
              value={form.stock}
              error={
                saveAttempted &&
                (form.stock.trim().length === 0 ||
                  !Number.isInteger(Number(form.stock)) ||
                  Number(form.stock) < 0)
              }
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  stock: event.target.value,
                }))
              }
              slotProps={{ htmlInput: { min: 0, step: 1 } }}
            />
          </Stack>
          <TextField
            select
            label="Publication status"
            value={form.status}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                status: event.target.value as DashboardProductStatus,
              }))
            }
          >
            <MenuItem value="Draft">Draft</MenuItem>
            <MenuItem value="Published">Published</MenuItem>
          </TextField>
          {saveAttempted && !canSave && (
            <Typography role="alert" variant="body2" color="error">
              Add a name and SKU, and enter a non-negative price and whole stock
              quantity.
            </Typography>
          )}
        </Stack>
      </FormDialog>
    </Box>
  );
}
