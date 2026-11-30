import React from "react";
import BannerSection from "./BannerSection";
import { banners } from "./bannerData";

export const Banner1 = () => {
  return <BannerSection banners={banners.slice(0, 2)} />;
};