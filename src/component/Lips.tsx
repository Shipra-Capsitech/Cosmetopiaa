
import { useState, useEffect } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";
import { message } from "antd";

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
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [addingProductId, setAddingProductId] =
    useState<string | null>(null);

  // SEARCH
  const [searchQuery, setSearchQuery] = useState("");

  // FILTER STATES
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number>(5000);

  // SORT STATES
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

  // GET SELECTED SORT LABEL
  const getSortLabel = () => {
    return (
      sortOptions.find((option) => option.value === sortBy)?.label ||
      "Featured"
    );
  };

  // FETCH PRODUCTS FROM BACKEND
  useEffect(() => {
    const fetchProducts = async () => {
      try {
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
          ].includes(product.category?.trim().toLowerCase())
        );

        setProducts(lipsProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // SEARCH, FILTER AND SORT PRODUCTS
  const filterProducts = products
    .filter((product) => {
      // SEARCH FILTER
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());

      // STOCK FILTER
      const matchesStock =
        !inStockOnly ||
        (product.stock !== false && (product.left ?? 0) > 0);

      // PRICE FILTER
      const matchesPrice = product.price <= maxPrice;

      return matchesSearch && matchesStock && matchesPrice;
    })
    .sort((a, b) => {
      switch (sortBy) {
        // ORIGINAL API ORDER
        case "featured":
          return 0;

        // MOST RELEVANT
        case "relevant": {
          const query = searchQuery.trim().toLowerCase();

          if (!query) return 0;

          const aStarts = a.name.toLowerCase().startsWith(query);
          const bStarts = b.name.toLowerCase().startsWith(query);

          return Number(bStarts) - Number(aStarts);
        }

        // A-Z
        case "az":
          return a.name.localeCompare(b.name);

        // Z-A
        case "za":
          return b.name.localeCompare(a.name);

        // LOW TO HIGH
        case "price-asc":
          return a.price - b.price;

        // HIGH TO LOW
        case "price-desc":
          return b.price - a.price;

        default:
          return 0;
      }
    });

  // ADD PRODUCT TO CART
  const handleAddToCart = async (product: Product) => {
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
      const response = await API.post("/Cart", cartData);

      console.log("MongoDB Cart Response:", response.data);

      // GET EXISTING LOCAL CART
      const existingCart: CartItem[] = JSON.parse(
        localStorage.getItem("cart") || "[]"
      );

      // CHECK EXISTING PRODUCT
      const existingProduct = existingCart.find(
        (item) => item.id === product.id
      );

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

      // SAVE IN LOCAL STORAGE
      localStorage.setItem("cart", JSON.stringify(updatedCart));

      // UPDATE NAVBAR CART COUNT
      window.dispatchEvent(new Event("cartUpdated"));

      message.success("Product added to cart successfully!");
    } catch (error: any) {
      console.error(
        "Add to cart error:",
        error.response?.data || error.message
      );

      if (error.response?.status === 401) {
        message.error("Please login before adding products to cart");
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

  // CLEAR ALL FILTERS
  const clearFilters = () => {
    setInStockOnly(false);
    setMaxPrice(5000);
    setSearchQuery("");
  };

  // UI
  return (
    <div className="min-h-screen bg-white text-black">

      {/* OFFER BAR */}
      <div className="h-[52px] bg-[#111111] flex items-center justify-center">
        <p className="text-white text-sm font-semibold">
          ✦ FREE GIFT ON ORDERS ABOVE ₹799 ✦
        </p>
      </div>

      {/* NAVBAR */}
      <nav className="h-[82px] border-b border-gray-200 flex items-center px-[265px]">
        <div className="w-[260px]">
          <h1 className="text-[31px] font-light tracking-[-2px]">
            <Link
              to="/"
              className="text-3xl font-bold text-[#f84ea0] italic"
            >
              Cosmetopia
            </Link>
          </h1>
        </div>
      </nav>

      {/* MAIN */}
      <main className="w-[1000px] mx-auto">

        {/* PAGE TITLE */}
        <section className="pt-[12px]">
          <h2 className="text-[31px] font-bold text-[#360099]">
            Lips
          </h2>

          <p className="text-[13px] text-gray-700 mt-1">
            {filterProducts.length} Products
          </p>
        </section>

        {/* FILTER AND SORT */}
        <div className="mt-[49px] mb-[27px] flex justify-between items-center">

          {/* FILTER BUTTON */}
          <button
            onClick={() => setShowFilterPanel(!showFilterPanel)}
            className="text-[15px] font-medium"
          >
            ⚙ Filter
          </button>

          {/* SORT BUTTON */}
          <div className="relative">
            <button
              onClick={() =>
                setShowSortDropdown(!showSortDropdown)
              }
              className="text-[14px] border border-gray-300 px-4 py-2 rounded-md"
            >
              Sort by: {getSortLabel()} ⌄
            </button>

            {/* SORT DROPDOWN */}
            {showSortDropdown && (
              <div className="absolute right-0 top-full mt-2 w-[220px] bg-white border border-gray-200 shadow-lg z-20 rounded-md">

                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      setSortBy(option.value);
                      setShowSortDropdown(false);
                    }}
                    className={`block w-full text-left px-4 py-3 text-[13px] hover:bg-pink-50 ${
                      sortBy === option.value
                        ? "text-pink-600 font-semibold"
                        : "text-gray-700"
                    }`}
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
          <div className="border border-gray-200 rounded-md p-5 mb-6">

            <h3 className="font-semibold text-[16px] mb-4">
              Filter Products
            </h3>

            {/* SEARCH */}
            <div className="mb-5">
              <label className="text-sm font-medium block mb-2">
                Search Products
              </label>

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search lip products..."
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-pink-500"
              />
            </div>

            {/* STOCK FILTER */}
            <div className="mb-5">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) =>
                    setInStockOnly(e.target.checked)
                  }
                  className="accent-pink-500"
                />

                In stock only
              </label>
            </div>

            {/* PRICE FILTER */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium">
                  Maximum Price
                </label>

                <span className="text-sm font-semibold">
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
                className="w-full accent-pink-500"
              />
            </div>

            {/* CLEAR FILTERS */}
            <button
              onClick={clearFilters}
              className="text-sm text-pink-600 underline mt-4"
            >
              Clear Filters
            </button>

          </div>
        )}

        {/* LOADING */}
        {loading && (
          <p className="text-center mt-10">
            Loading Lips products...
          </p>
        )}

        {/* ERROR */}
        {error && (
          <p className="text-center text-red-500 mt-10">
            {error}
          </p>
        )}

        {/* PRODUCT GRID */}
        {!loading && !error && filterProducts.length > 0 && (
          <div className="grid grid-cols-4 gap-[15px]">

            {filterProducts.map((product) => (
              <div
                key={product.id}
                className="border border-gray-200 bg-white overflow-hidden"
              >

                {/* PRODUCT IMAGE */}
                <div className="h-[250px] bg-[#f5f5f5]">
                  <img
                    src={product.image || product.imageUrl || ""}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* PRODUCT DETAILS */}
                <div className="p-3">

                  <h3 className="text-[14px] font-semibold">
                    {product.name}
                  </h3>

                  <p className="text-[15px] font-bold mt-2">
                    ₹{product.price}
                  </p>

                  {/* ADD TO CART */}
                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={
                      addingProductId === product.id ||
                      product.stock === false ||
                      (product.left !== undefined &&
                        product.left <= 0)
                    }
                    className="w-full h-[39px] bg-[#e83f83] hover:bg-[#d82f72] text-white font-semibold text-[13px] mt-4 rounded-[5px] disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {addingProductId === product.id
                      ? "ADDING..."
                      : product.stock === false ||
                        (product.left !== undefined &&
                          product.left <= 0)
                      ? "OUT OF STOCK"
                      : "ADD TO CART"}
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}

        {/* NO PRODUCTS */}
        {!loading && !error && filterProducts.length === 0 && (
          <p className="text-center mt-10 text-gray-500">
            No Lips products found.
          </p>
        )}

      </main>
    </div>
  );
}

export default Lips;
