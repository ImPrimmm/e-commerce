import HeaderSection from "@/components/header-section";
import { Metadata } from "next";
import { Suspense } from "react";
import Main from "@/components/main";
import ProductSkeleton from "@/components/skeletons/product-skeleton";

export const metadata: Metadata = {
  title: "Wallpepers & Styles",
  description: "Choose your best wall today.",
};

const ProductPage = () => {
  return (
    <div>
      <HeaderSection title="Rooms & Styles" subtitle="Design your drem wall." />
      <div className="mt-10 px-4">
        <Suspense fallback={<ProductSkeleton />}>
          <Main />
        </Suspense>
      </div>
    </div>
  );
};

export default ProductPage;
