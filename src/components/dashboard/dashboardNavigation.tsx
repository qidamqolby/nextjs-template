import AssessmentOutlined from "@mui/icons-material/AssessmentOutlined";
import ArticleOutlined from "@mui/icons-material/ArticleOutlined";
import DashboardOutlined from "@mui/icons-material/DashboardOutlined";
import ForumOutlined from "@mui/icons-material/ForumOutlined";
import Inventory2Outlined from "@mui/icons-material/Inventory2Outlined";
import LocalOfferOutlined from "@mui/icons-material/LocalOfferOutlined";
import ModeCommentOutlined from "@mui/icons-material/ModeCommentOutlined";
import PagesOutlined from "@mui/icons-material/PagesOutlined";
import PeopleAltOutlined from "@mui/icons-material/PeopleAltOutlined";
import PhotoLibraryOutlined from "@mui/icons-material/PhotoLibraryOutlined";
import ShoppingCartOutlined from "@mui/icons-material/ShoppingCartOutlined";
import WidgetsOutlined from "@mui/icons-material/WidgetsOutlined";
import type { AppShellNavigationGroup } from "@/components/ui/app-shell";

export const dashboardNavigationGroups: readonly AppShellNavigationGroup[] = [
  {
    id: "general",
    label: "General",
    items: [
      { label: "Overview", href: "/dashboard", icon: <DashboardOutlined /> },
      { label: "Component preview", href: "/", icon: <WidgetsOutlined /> },
    ],
  },
  {
    id: "wordpress",
    label: "WordPress",
    items: [
      {
        label: "Posts",
        disabled: true,
        secondaryLabel: "Coming soon",
        icon: <ArticleOutlined />,
      },
      {
        label: "Pages",
        disabled: true,
        secondaryLabel: "Coming soon",
        icon: <PagesOutlined />,
      },
      {
        label: "Media library",
        disabled: true,
        secondaryLabel: "Coming soon",
        icon: <PhotoLibraryOutlined />,
      },
      {
        label: "Comments",
        disabled: true,
        secondaryLabel: "Coming soon",
        icon: <ModeCommentOutlined />,
      },
    ],
  },
  {
    id: "woocommerce",
    label: "WooCommerce",
    items: [
      {
        label: "Products",
        href: "/dashboard/products",
        icon: <Inventory2Outlined />,
      },
      {
        label: "Orders",
        href: "/dashboard/orders",
        icon: <ShoppingCartOutlined />,
      },
      {
        label: "Customers",
        disabled: true,
        secondaryLabel: "Coming soon",
        icon: <PeopleAltOutlined />,
      },
      {
        label: "Coupons",
        disabled: true,
        secondaryLabel: "Coming soon",
        icon: <LocalOfferOutlined />,
      },
      {
        label: "Analytics",
        disabled: true,
        secondaryLabel: "Coming soon",
        icon: <AssessmentOutlined />,
      },
    ],
  },
  {
    id: "support",
    label: "Support",
    items: [
      { label: "Live chat", href: "/dashboard/chat", icon: <ForumOutlined /> },
    ],
  },
];
