import ProductsClient from "./ProductClient";

async function getProducts({ sort, category, page }) {
  try {
    const baseUrl =
      process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

    const res = await fetch(
      `${baseUrl}/api/product?sort=${encodeURIComponent(
        sort
      )}&category=${encodeURIComponent(category)}&page=${page}&limit=9`,
      {
        cache: "no-store", // always fetch fresh data
        next: { revalidate: 0 }, // explicit for Next.js caching
      }
    );

    if (!res.ok) {
      console.error("❌ Failed to fetch products:", res.statusText);
      return { products: [], totalPages: 1 };
    }

    return res.json();
  } catch (error) {
    console.error("❌ Error fetching products:", error);
    return { products: [], totalPages: 1 };
  }
}

export default async function ProductsPage({ searchParams }) {
  const searchParam = await searchParams;
  const sort = searchParam?.sort || "newest";
  const category = searchParam?.category || "";
  const page = Number(searchParam?.page) || 1;

  const data = await getProducts({ sort, category, page });

  return (
    <ProductsClient
      initialProducts={data.products}
      totalPages={data.totalPages}
      initialSort={sort}
      initialCategory={category}
      initialPage={page}
    />
  );
}
