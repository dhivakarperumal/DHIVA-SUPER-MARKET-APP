import appColors from '../../theme/colors.json';
export const banners = [
  {
    id: 1,
    title: "100% ORGANIC",
    subtitle: "Fresh & Healthy",
    desc: "🌿 Freshness Guaranteed • Shop Today",
    button: "Shop",
    image: require("../../assets/images/bannersm1.png"),
    colors: [appColors.successPale, appColors.successBorder],
  },
  {
    id: 2,
    title: "COMBO",
    subtitle: "More Savings",
    desc: "💰 Save More • Shop Smarter",
    button: "Shop",
    image: require("../../assets/images/banner2.png"),
    colors: [appColors.warningSurface, appColors.warningBorder],
  },
  {
    id: 3,
    title: "SUPER",
    subtitle: "Top Brands",
    desc: "🛍️ Premium Groceries • Affordable Prices",
    button: "Shop",
    image: require("../../assets/images/bannersm4.png"),
    colors: [appColors.accentSurface, appColors.accentBorder],
  },
  {
    id: 4,
    title: "FREE",
    subtitle: "Delivery",
    desc: "🚚 Fast Delivery • Fresh Every Day",
    button: "Order",
    image: require("../../assets/images/withoubgbanner3.png"),
    colors: [appColors.infoSurface, appColors.infoBorder],
  },
];