"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import {
  FunnelIcon,
  MinusIcon,
  PlusIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";

export default function ProductsClient({
  initialProducts,
  totalPages,
  initialSort,
  initialCategory,
  initialPage,
}) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [products, setProducts] = useState(initialProducts);
  const [sort, setSort] = useState(initialSort);
  const [category, setCategory] = useState(initialCategory);
  const [page, setPage] = useState(initialPage);
  const [pages, setPages] = useState(totalPages);

  // Fetch when filters/page change
  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch(
        `/api/product?sort=${sort}&category=${category}&page=${page}&limit=9`
      );
      const data = await res.json();
      setProducts(data.products);
      setPages(data.totalPages);
    };
    fetchProducts();
  }, [sort, category, page]);

  const categories = ["Electronics", "Fashion", "Home", "Books", "Toys"];
  const sortOptions = [
    { label: "Newest", value: "newest" },
    { label: "Most Popular", value: "popular" },
    { label: "Price: Low to High", value: "priceLow" },
    { label: "Price: High to Low", value: "priceHigh" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* 📱 Mobile filter drawer */}
      <Dialog
        open={mobileFiltersOpen}
        onClose={setMobileFiltersOpen}
        className="relative z-40 lg:hidden"
      >
        <DialogBackdrop className="fixed inset-0 bg-black/25" />
        <div className="fixed inset-0 flex">
          <DialogPanel className="ml-auto w-full max-w-xs bg-white p-6 shadow-xl flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-medium">Filters</h2>
              <button onClick={() => setMobileFiltersOpen(false)}>
                <XMarkIcon className="h-6 w-6 text-gray-500" />
              </button>
            </div>

            {/* Category */}
            <Disclosure as="div" className="border-t pt-4">
              <DisclosureButton className="flex w-full justify-between py-2 text-gray-700 font-medium">
                <span>Category</span>
                <PlusIcon className="h-5 w-5 ui-open:hidden" />
                <MinusIcon className="h-5 w-5 hidden ui-open:block" />
              </DisclosureButton>
              <DisclosurePanel>
                {categories.map((c) => (
                  <div key={c} className="flex items-center gap-2 py-1">
                    <input
                      type="radio"
                      id={`m-${c}`}
                      name="mobile-category"
                      value={c}
                      checked={category === c}
                      onChange={(e) => setCategory(e.target.value)}
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                    />
                    <label htmlFor={`m-${c}`} className="text-sm text-gray-700">
                      {c}
                    </label>
                  </div>
                ))}
              </DisclosurePanel>
            </Disclosure>

            {/* Sort */}
            <Disclosure as="div" className="border-t pt-4 mt-4">
              <DisclosureButton className="flex w-full justify-between py-2 text-gray-700 font-medium">
                <span>Sort By</span>
                <PlusIcon className="h-5 w-5 ui-open:hidden" />
                <MinusIcon className="h-5 w-5 hidden ui-open:block" />
              </DisclosureButton>
              <DisclosurePanel>
                {sortOptions.map((o) => (
                  <div key={o.value} className="flex items-center gap-2 py-1">
                    <input
                      type="radio"
                      id={`m-sort-${o.value}`}
                      name="mobile-sort"
                      value={o.value}
                      checked={sort === o.value}
                      onChange={(e) => setSort(e.target.value)}
                      className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
                    />
                    <label
                      htmlFor={`m-sort-${o.value}`}
                      className="text-sm text-gray-700"
                    >
                      {o.label}
                    </label>
                  </div>
                ))}
              </DisclosurePanel>
            </Disclosure>

            <div className="mt-auto pt-6">
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full bg-indigo-600 text-white py-2 rounded-md font-medium hover:bg-indigo-700"
              >
                Apply Filters
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>

      {/* 🖥️ Main content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex justify-between items-center pb-6">
          <h1 className="text-3xl font-bold text-gray-900">Products</h1>
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden p-2 border rounded-md hover:bg-gray-100"
          >
            <FunnelIcon className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        <section className="pt-8 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar filters (desktop) */}
            <aside className="hidden lg:block">
              <div className="sticky top-30 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h3 className="font-semibold text-gray-900 text-lg mb-4">
                  Categories
                </h3>
                <div className="space-y-3">
                  {categories.map((c) => (
                    <label
                      key={c}
                      className="flex items-center gap-2 cursor-pointer hover:text-indigo-600"
                    >
                      <input
                        type="radio"
                        name="category"
                        value={c}
                        checked={category === c}
                        onChange={(e) => setCategory(e.target.value)}
                        className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
                      />
                      <span className="text-sm">{c}</span>
                    </label>
                  ))}
                  <button
                    onClick={() => setCategory("")}
                    className="block text-xs text-indigo-600 mt-2 hover:underline"
                  >
                    Clear
                  </button>
                </div>

                <h3 className="font-semibold text-gray-900 text-lg mt-8 mb-4">
                  Sort By
                </h3>
                <div className="space-y-2">
                  {sortOptions.map((o) => (
                    <label
                      key={o.value}
                      className="flex items-center gap-2 cursor-pointer hover:text-indigo-600"
                    >
                      <input
                        type="radio"
                        name="sort"
                        value={o.value}
                        checked={sort === o.value}
                        onChange={(e) => setSort(e.target.value)}
                        className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
                      />
                      <span className="text-sm">{o.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </aside>

            {/* Products grid */}
            <div className="lg:col-span-3">
              {products?.length === 0 ? (
                <p className="text-gray-500">No products found.</p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {products?.map((p, i) => (
  <a
    href="#"
    key={p._id}
    className="group flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow-lg transition-transform hover:-translate-y-1"
  >
    {/* Image */}
    <div className="relative w-full h-40 sm:h-48 bg-gray-50">
      <Image
        src={p.images?.[0] || "/vercel.svg"}
        alt={p.name}
        fill
        className="object-cover rounded-md transition duration-500 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw,
               (max-width: 1200px) 50vw,
               33vw"
        priority={i<3} // only first row gets priority
      />
    </div>

    {/* Content */}
    <div className="flex flex-col flex-1 p-3">
      {/* Title */}
      <h3 className="text-sm font-medium text-gray-900 line-clamp-2 group-hover:text-indigo-600">
        {p.name}
      </h3>

      {/* Ratings */}
      <div className="mt-1 flex items-center gap-1 text-yellow-500 text-xs">
        {"★".repeat(Math.round(p.rating || 4))}
        {"☆".repeat(5 - Math.round(p.rating || 4))}
        <span className="text-gray-500 ml-1">
          ({p.reviews || 120})
        </span>
      </div>

      {/* Price */}
      <div className="mt-2 flex items-center gap-2">
        <p className="text-base font-semibold text-indigo-600">
          ₹{p.price}
        </p>
        {p.originalPrice && (
          <p className="text-xs text-gray-500 line-through">
            ₹{p.originalPrice}
          </p>
        )}
      </div>

      {/* CTA */}
      <button className="mt-3 w-full text-sm bg-indigo-600 text-white py-1.5 rounded-md hover:bg-indigo-700 transition">
        Add to Cart
      </button>
    </div>
  </a>
))}

                </div>
              )}

              {/* Pagination */}
              <div className="flex justify-center gap-2 mt-8">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 border rounded-md bg-white shadow-sm text-sm font-medium disabled:opacity-50 hover:bg-gray-100"
                >
                  Prev
                </button>
                <span className="px-4 py-2 text-sm text-gray-700">
                  Page {page} of {pages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(pages, p + 1))}
                  disabled={page === pages}
                  className="px-4 py-2 border rounded-md bg-white shadow-sm text-sm font-medium disabled:opacity-50 hover:bg-gray-100"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
