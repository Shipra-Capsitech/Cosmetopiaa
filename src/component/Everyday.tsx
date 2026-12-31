
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { message } from "antd";
import {
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import API from "../api/axios";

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

// SORT TYPE
type SortOption =
  | "featured"
  | "relevant"
  | "az"
  | "za"
  | "price-asc"
  | "price-desc";

function Everyday() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // ADD TO CART LOADING STATE
  const [addingProductId, setAddingProductId] =
    useState<string | null>(null);

  // =====================================
  // FETCH EVERYDAY PRODUCTS
  // =====================================

  const {
    data: products = [],
    isLoading: loading,
    isError,
    error,
  } = useQuery<Product[]>({
    queryKey: ["everydayProducts"],

    queryFn: async () => {
      const response = await API.get<Product[]>("/Product");

      return response.data.filter(
        (product) =>
          product.category?.trim().toLowerCase() === "everyday"
      );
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

  // =====================================
  // SORT OPTIONS
  // =====================================

  const sortOptions: { label: string; value: SortOption }[] = [
    { label: "Featured", value: "featured" },
    { label: "Most relevant", value: "relevant" },
    { label: "Alphabetically, A-Z", value: "az" },
    { label: "Alphabetically, Z-A", value: "za" },
    { label: "Price, low to high", value: "price-asc" },
    { label: "Price, high to low", value: "price-desc" },
  ];

  // GET SORT LABEL
  const getSortLabel = () => {
    return (
      sortOptions.find((option) => option.value === sortBy)?.label ||
      "Featured"
    );
  };

  // =====================================
  // FILTER AND SORT PRODUCTS
  // =====================================

  const filterProducts = [...products]
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());

      const matchesStock =
        !inStockOnly ||
        (product.stock !== false && (product.left ?? 0) > 0);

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

    // CHECK STOCK
    if (
      product.stock === false ||
      (product.left !== undefined && product.left <= 0)
    ) {
      message.error("Product is out of stock");
      return;
    }

    try {
      setAddingProductId(product.id);

      // BACKEND CART DATA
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
        localStorage.getItem("cart") || "[]"
      );

      // FIND EXISTING PRODUCT
      const existingProduct = existingCart.find(
        (item) => item.id === product.id
      );

      // UPDATE LOCAL CART
      let updatedCart: CartItem[];

      if (existingProduct) {
        updatedCart = existingCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      } else {
        updatedCart = [
          ...existingCart,
          {
            ...product,
            quantity: 1,
          },
        ];
      }

      // SAVE LOCAL CART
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
        error.response?.data || error.message
      );

      if (error.response?.status === 401) {
        message.error("Session expired. Please login again.");
        navigate("/Login");
      } else {
        message.error(
          error.response?.data?.message ||
            "Failed to save product in database"
        );
      }
    } finally {
      setAddingProductId(null);
    }
  };

  // =====================================
  // CLEAR FILTERS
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
  <div className="min-h-screen bg-[#f8f4e9] text-[#30271d]">

    {/* HEADER */}
    <section
      className="px-[65px] py-[55px] border-b-2 border-[#89652d]"
      style={{
        backgroundImage:
          "radial-gradient(#ded5c5 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <Link
        to="/"
        className="text-sm font-bold hover:text-[#f34e91]"
      >
        ← All products
      </Link>

      <h1 className="text-[65px] font-black tracking-tight mt-5 leading-none">
        All <span className="text-[#89652d]">Everyday</span>
      </h1>

      <p className="text-[17px] mt-4 text-[#665e52]">
       Everyday essentials, all in one spot. Pick your essentials.
      </p>
    </section>

    {/* PRODUCTS SECTION */}
    <main className="px-[65px] py-[65px]">

      {/* FILTER AND SORT */}
      <div className="flex justify-between items-center mb-8">

        <button
          onClick={() => setShowFilterPanel(!showFilterPanel)}
          className="border-2 border-[#89652d] rounded-full px-5 py-2 font-bold hover:bg-[#89652d] hover:text-white transition"
        >
          ⚙ Filter
        </button>

        <div className="relative">

          <button
            onClick={() =>
              setShowSortDropdown(!showSortDropdown)
            }
            className="border-2 border-[#89652d] rounded-full px-5 py-2 font-bold"
          >
            Sort by: {getSortLabel()} ⌄
          </button>

          {showSortDropdown && (
            <div className="absolute right-0 top-full mt-2 w-[220px] bg-[#fffdf7] border-2 border-[#89652d] rounded-xl shadow-lg z-20 overflow-hidden">

              {sortOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    setSortBy(option.value);
                    setShowSortDropdown(false);
                  }}
                  className="block w-full text-left px-4 py-3 text-sm hover:bg-[#f5ead8]"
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
        <div className="border-2 border-[#89652d] rounded-2xl p-6 mb-8 bg-[#fffdf7]">

          <h3 className="font-bold text-lg mb-4">
            Filter Products
          </h3>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lip products..."
            className="w-full border-2 border-[#89652d] rounded-full px-4 py-3 outline-none focus:border-[#f34e91]"
          />

          <label className="flex items-center gap-2 mt-5 font-medium">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) =>
                setInStockOnly(e.target.checked)
              }
              className="accent-[#89652d]"
            />
            In stock only
          </label>

          <div className="mt-5">
            <div className="flex justify-between">
              <label className="font-semibold">
                Maximum Price
              </label>
              <span className="font-bold">
                ₹{maxPrice}
              </span>
            </div>

            <input
              type="range"
              min="0"
              max="5000"
              step="100"
              value={maxPrice}
              onChange={(e) =>
                setMaxPrice(Number(e.target.value))
              }
              className="w-full accent-[#89652d] mt-3"
            />
          </div>

          <button
            onClick={clearFilters}
            className="text-[#a64a62] underline font-semibold mt-5"
          >
            Clear Filters
          </button>

        </div>
      )}

      {/* LOADING */}
      {loading && (
        <p className="text-center py-10 font-semibold">
          Loading Everyday products...
        </p>
      )}

      {/* ERROR */}
      {isError && (
        <p className="text-center text-red-500 py-10">
          {error instanceof Error
            ? error.message
            : "Failed to load Everyday products"}
        </p>
      )}

      {/* PRODUCT GRID */}
      {!loading && !isError && filterProducts.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

          {filterProducts.map((product) => (
            <div
              key={product.id}
              className="bg-[#fffdf7] border-2 border-[#89652d] rounded-[32px] overflow-hidden shadow-[5px_7px_0px_#89652d] hover:-translate-y-1 transition-transform duration-300"
            >

              {/* PRODUCT IMAGE */}
              <div className="relative h-[255px] bg-[#f0e8d7] flex items-center justify-center p-5">

                <img
                  src={product.image || product.imageUrl || ""}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />

              </div>

              {/* PRODUCT DETAILS */}
              <div className="p-5">

                <h3 className="text-[17px] font-extrabold text-[#30271d]">
                  {product.name}
                </h3>

                <p className="text-sm text-[#665e52] mt-2">
                  {product.category}
                </p>

                <div className="flex justify-between items-center mt-5">

                  <span className="text-[22px] font-black">
                    ₹{product.price}
                  </span>

                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={
                      addingProductId === product.id ||
                      product.stock === false ||
                      (product.left !== undefined &&
                        product.left <= 0)
                    }
                    className="bg-[#89652d] border-2 border-[#89652d] rounded-full px-5 py-2 text-sm font-extrabold text-white shadow-[2px_3px_0px_#ded5c5] hover:bg-[#30271d] hover:border-[#30271d] hover:text-white transition-all disabled:bg-gray-400 disabled:cursor-not-allowed disabled:shadow-none"
                  >
                    {addingProductId === product.id
                      ? "ADDING..."
                      : product.stock === false ||
                        (product.left !== undefined &&
                          product.left <= 0)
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
        <p className="text-center py-16 text-[#8a8174] font-semibold">
          No Everyday products found.
        </p>
      )}

    </main>
  </div>
);
}

export default Everyday;
