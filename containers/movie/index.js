import FeaturedMovie from "@/components/featured-movie";
import React from "react";

function index({movie}) {
  return <FeaturedMovie movie={movie} isCompact={false} />;
}

export default index;
