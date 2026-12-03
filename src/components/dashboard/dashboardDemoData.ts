export type DashboardProductStatus = "Published" | "Draft";

export type DashboardProduct = {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  status: DashboardProductStatus;
};

export type DashboardOrderStatus =
  "Processing" | "Completed" | "On hold" | "Pending payment" | "Cancelled";

export type DashboardOrder = {
  id: string;
  number: string;
  customer: string;
  email: string;
  createdAt: string;
  total: number;
  items: number;
  status: DashboardOrderStatus;
};

export const initialDashboardProducts: DashboardProduct[] = [
  {
    id: "P-1001",
    name: "Canvas Backpack",
    sku: "BAG-001",
    category: "Accessories",
    price: 84,
    stock: 12,
    status: "Published",
  },
  {
    id: "P-1002",
    name: "Ceramic Mug",
    sku: "HOME-028",
    category: "Home",
    price: 18,
    stock: 4,
    status: "Published",
  },
  {
    id: "P-1003",
    name: "Organic Cotton Tee",
    sku: "APP-103",
    category: "Apparel",
    price: 29,
    stock: 21,
    status: "Published",
  },
  {
    id: "P-1004",
    name: "Everyday Tote",
    sku: "BAG-014",
    category: "Accessories",
    price: 24,
    stock: 3,
    status: "Published",
  },
  {
    id: "P-1005",
    name: "Ceramic Planter",
    sku: "HOME-042",
    category: "Home",
    price: 39,
    stock: 8,
    status: "Published",
  },
  {
    id: "P-1006",
    name: "Travel Bottle",
    sku: "ACC-218",
    category: "Accessories",
    price: 32,
    stock: 0,
    status: "Draft",
  },
  {
    id: "P-1007",
    name: "Journal Set",
    sku: "PAP-007",
    category: "Stationery",
    price: 16,
    stock: 7,
    status: "Published",
  },
];

export const initialDashboardOrders: DashboardOrder[] = [
  {
    id: "1048",
    number: "#1048",
    customer: "Olivia Rhye",
    email: "olivia@example.com",
    createdAt: "Oct 02, 2026",
    total: 248,
    items: 3,
    status: "Processing",
  },
  {
    id: "1047",
    number: "#1047",
    customer: "Phoenix Baker",
    email: "phoenix@example.com",
    createdAt: "Oct 02, 2026",
    total: 128,
    items: 2,
    status: "Completed",
  },
  {
    id: "1046",
    number: "#1046",
    customer: "Lana Steiner",
    email: "lana@example.com",
    createdAt: "Oct 01, 2026",
    total: 532,
    items: 5,
    status: "On hold",
  },
  {
    id: "1045",
    number: "#1045",
    customer: "Demi Wilkinson",
    email: "demi@example.com",
    createdAt: "Oct 01, 2026",
    total: 86,
    items: 1,
    status: "Completed",
  },
  {
    id: "1044",
    number: "#1044",
    customer: "Candice Wu",
    email: "candice@example.com",
    createdAt: "Sep 30, 2026",
    total: 194,
    items: 2,
    status: "Pending payment",
  },
  {
    id: "1043",
    number: "#1043",
    customer: "Natali Craig",
    email: "natali@example.com",
    createdAt: "Sep 30, 2026",
    total: 76,
    items: 1,
    status: "Processing",
  },
  {
    id: "1042",
    number: "#1042",
    customer: "Drew Cano",
    email: "drew@example.com",
    createdAt: "Sep 29, 2026",
    total: 314,
    items: 4,
    status: "Cancelled",
  },
  {
    id: "1041",
    number: "#1041",
    customer: "Orlando Diggs",
    email: "orlando@example.com",
    createdAt: "Sep 29, 2026",
    total: 159,
    items: 2,
    status: "On hold",
  },
];
