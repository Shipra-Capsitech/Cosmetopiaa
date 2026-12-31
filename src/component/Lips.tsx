import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { message } from "antd";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import API from "../api/axios";

// SORT TYPE
type SortOption =
  | "featured"
  | "relevant"
  | "az"
  | "za"
  | "price-asc"
  | "price-desc";

// PRODUCT INTERFACE
interface Product {
  id: string;
  name: string;
  image?: string;
  imageUrl?: string;
  price: number;
  category: string;
  stock?: boolean;
  left?: number;
}

// CART INTERFACE
interface CartItem extends Product {
  quantity: number;
}

function Lips() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // ADDING PRODUCT LOADING STATE
  const [addingProductId, setAddingProductId] = useState<string | null>(null);

  // =====================================
  // GET LIPS PRODUCTS USING TANSTACK QUERY
  // =====================================

  const {
    data: products = [],
    isLoading: loading,
    isError,
    error,
  } = useQuery<Product[]>({
    queryKey: ["lipsProducts"],

    queryFn: async () => {
      const response = await API.get<Product[]>("/Product");

      const lipsProducts = response.data.filter((product) =>
        [
          "lips",
          "lipstick",
          "lip gloss",
          "lip balm",
          "lip tint",
          "lip liner",
          "lip oil",
        ].includes(product.category?.trim().toLowerCase()),
      );

      return lipsProducts;
    },
  });

  // =====================================
  // SEARCH, FILTER AND SORT STATES
  // =====================================

  const [searchQuery, setSearchQuery] = useState("");
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  // SORT OPTIONS

  const sortOptions: { label: string; value: SortOption }[] = [
    { label: "Featured", value: "featured" },
    { label: "Most relevant", value: "relevant" },
    { label: "Alphabetically, A-Z", value: "az" },
    { label: "Alphabetically, Z-A", value: "za" },
    { label: "Price, low to high", value: "price-asc" },
    { label: "Price, high to low", value: "price-desc" },
  ];

  const getSortLabel = () => {
    return (
      sortOptions.find((option) => option.value === sortBy)?.label || "Featured"
    );
  };

  // SEARCH, FILTER AND SORT PRODUCTS

  const filterProducts = products
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());

      const matchesStock =
        !inStockOnly || (product.stock !== false && (product.left ?? 0) > 0);

      const matchesPrice = product.price <= maxPrice;

      return matchesSearch && matchesStock && matchesPrice;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "featured":
          return 0;

        case "relevant": {
          const query = searchQuery.trim().toLowerCase();

          if (!query) return 0;

          const aStarts = a.name.toLowerCase().startsWith(query);
          const bStarts = b.name.toLowerCase().startsWith(query);

          return Number(bStarts) - Number(aStarts);
        }

        case "az":
          return a.name.localeCompare(b.name);

        case "za":
          return b.name.localeCompare(a.name);

        case "price-asc":
          return a.price - b.price;

        case "price-desc":
          return b.price - a.price;

        default:
          return 0;
      }
    });

  // =====================================
  // ADD PRODUCT TO CART
  // =====================================

  const handleAddToCart = async (product: Product) => {
    const token = localStorage.getItem("token");

    // CHECK LOGIN
    if (!token) {
      message.error("Please login before adding products to cart");
      navigate("/Login");
      return;
    }

    try {
      setAddingProductId(product.id);

      // PRODUCT DATA FOR BACKEND
      const cartData = {
        productId: product.id,
        productName: product.name,
        imageUrl: product.imageUrl || product.image || "",
        unitPrice: product.price,
        quantity: 1,
        totalPrice: product.price,
      };

      // SAVE PRODUCT IN MONGODB
      const response = await API.post("/Cart", cartData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("MongoDB Cart Response:", response.data);

      // GET EXISTING LOCAL CART
      const existingCart: CartItem[] = JSON.parse(
        localStorage.getItem("cart") || "[]",
      );

      // CHECK EXISTING PRODUCT
      const existingProduct = existingCart.find(
        (item) => item.id === product.id,
      );

      let updatedCart: CartItem[];

      if (existingProduct) {
        // INCREASE QUANTITY
        updatedCart = existingCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item,
        );
      } else {
        // ADD NEW PRODUCT
        updatedCart = [
          ...existingCart,
          {
            ...product,
            quantity: 1,
          },
        ];
      }

      // SAVE IN LOCAL STORAGE
      localStorage.setItem("cart", JSON.stringify(updatedCart));

      // REFRESH BACKEND CART QUERY
      await queryClient.invalidateQueries({
        queryKey: ["cart"],
      });

      // UPDATE NAVBAR CART COUNT
      window.dispatchEvent(new Event("cartUpdated"));

      message.success("Product added to cart successfully!");
    } catch (error: any) {
      console.error(
        "Add to cart error:",
        error.response?.data || error.message,
      );

      if (error.response?.status === 401) {
        message.error("Session expired. Please login again.");
        navigate("/Login");
      } else {
        message.error(
          error.response?.data?.message || "Failed to save product in database",
        );
      }
    } finally {
      setAddingProductId(null);
    }
  };

  // =====================================
  // CLEAR ALL FILTERS
  // =====================================

  const clearFilters = () => {
    setInStockOnly(false);
    setMaxPrice(5000);
    setSearchQuery("");
  };

  // =====================================
  // UI
  // =====================================

  return (
  <div className="min-h-screen bg-[#f8f4e9] text-[#211c18]">

    {/* HEADER */}
    <section
      className="px-6 md:px-[65px] py-12 md:py-[65px] border-b border-[#ded5c5]"
      style={{
        backgroundImage: "radial-gradient(#ded5c5 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <Link
        to="/"
        className="text-sm font-semibold text-[#80602c] hover:text-[#f34e91] transition"
      >
        ← All products
      </Link>

      <h1 className="text-5xl md:text-[65px] font-normal tracking-tight mt-6 leading-none font-serif">
        All <span className="text-[#89652d] italic">lips</span>
      </h1>

      <p className="text-base md:text-[17px] mt-5 text-[#665e52]">
        Glosses and lipsticks, all in one spot. Pick your pout.
      </p>
    </section>

    {/* PRODUCTS SECTION */}
    <main className="px-6 md:px-[65px] py-12 md:py-[65px]">

      {/* FILTER AND SORT */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-10">

        <button
          onClick={() => setShowFilterPanel(!showFilterPanel)}
          className="border border-[#89652d] rounded-full px-6 py-3 font-semibold text-[#30271d] hover:bg-[#89652d] hover:text-white transition-all duration-300"
        >
          ⚙ Filter
        </button>

        <div className="relative">
          <button
            onClick={() => setShowSortDropdown(!showSortDropdown)}
            className="border border-[#89652d] rounded-full px-6 py-3 font-semibold text-[#30271d] hover:bg-[#eee5d3] transition"
          >
            Sort by: {getSortLabel()} ⌄
          </button>

          {showSortDropdown && (
            <div className="absolute right-0 top-full mt-2 w-[220px] bg-[#fffdf7] border border-[#ded5c5] rounded-2xl shadow-xl z-20 overflow-hidden">

              {sortOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    setSortBy(option.value);
                    setShowSortDropdown(false);
                  }}
                  className="block w-full text-left px-5 py-3 text-sm text-[#30271d] hover:bg-[#f5ead8] transition"
                >
                  {option.label}
                </button>
              ))}

            </div>
          )}
        </div>
      </div>

      {/* FILTER PANEL */}
      {showFilterPanel && (
        <div className="border border-[#ded5c5] rounded-3xl p-6 md:p-8 mb-10 bg-[#fffdf7] shadow-sm">

          <h3 className="font-serif text-2xl text-[#30271d] mb-6">
            Filter Products
          </h3>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lip products..."
            className="w-full border border-[#c9bda8] rounded-full px-5 py-3 bg-[#faf7ef] outline-none focus:border-[#89652d] transition"
          />

          <label className="flex items-center gap-3 mt-6 font-medium text-[#51483c]">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="accent-[#89652d] w-4 h-4"
            />
            In stock only
          </label>

          <div className="mt-6">

            <div className="flex justify-between text-[#51483c]">
              <label className="font-semibold">
                Maximum Price
              </label>

              <span className="font-bold text-[#89652d]">
                ₹{maxPrice}
              </span>
            </div>

            <input
              type="range"
              min="0"
              max="5000"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#89652d] mt-4"
            />
          </div>

          <button
            onClick={clearFilters}
            className="text-[#a64a62] underline font-semibold mt-6 hover:text-[#30271d] transition"
          >
            Clear Filters
          </button>

        </div>
      )}

      {/* LOADING */}
      {loading && (
        <p className="text-center py-16 font-medium text-[#80602c]">
          Loading Lips products...
        </p>
      )}

      {/* ERROR */}
      {isError && (
        <p className="text-center text-red-500 py-16">
          {error instanceof Error
            ? error.message
            : "Failed to load Lips products"}
        </p>
      )}

      {/* PRODUCT GRID */}
      {!loading && !isError && filterProducts.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

          {filterProducts.map((product) => (
            <div
              key={product.id}
              className="bg-[#fffdf7] border border-[#e1d8c8] rounded-[25px] overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >

              {/* PRODUCT IMAGE */}
              <div className="relative h-[255px] bg-[#f0e8d7] flex items-center justify-center p-5">

                <img
                  src={product.image || product.imageUrl || ""}
                  alt={product.name}
                  className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                />

              </div>

              {/* PRODUCT DETAILS */}
              <div className="p-5">

                <h3 className="text-[17px] font-bold text-[#30271d]">
                  {product.name}
                </h3>

                <p className="text-sm text-[#8a8174] mt-2">
                  {product.category}
                </p>

                <div className="flex justify-between items-center mt-6">

                  <span className="text-[22px] font-bold text-[#89652d]">
                    ₹{product.price}
                  </span>

                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={
                      addingProductId === product.id ||
                      product.stock === false ||
                      (product.left !== undefined && product.left <= 0)
                    }
                    className="bg-[#89652d] border border-[#89652d] rounded-full px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#30271d] hover:border-[#30271d] transition-all duration-300 disabled:bg-gray-400 disabled:border-gray-400 disabled:cursor-not-allowed"
                  >
                    {addingProductId === product.id
                      ? "ADDING..."
                      : product.stock === false ||
                          (product.left !== undefined && product.left <= 0)
                        ? "SOLD OUT"
                        : "Add to bag"}
                  </button>

                </div>
              </div>
            </div>
          ))}

        </div>
      )}

      {/* NO PRODUCTS */}
      {!loading && !isError && filterProducts.length === 0 && (
        <p className="text-center py-20 text-[#8a8174] font-medium">
          No Lips products found.
        </p>
      )}

    </main>
  </div>
);
}

export default Lips;