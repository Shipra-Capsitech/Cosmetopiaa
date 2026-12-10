
import { useState, useEffect } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";
import { message } from "antd";

interface Product {
  id: string;
  name: string;
  image?: string;
  imageUrl?: string;
  price: number;
  category: string;
  stock: boolean;
  left: number;
}

interface CartItem extends Product {
  quantity: number;
}

type SortOption =
  | "featured"
  | "relevant"
  | "az"
  | "za"
  | "price-asc"
  | "price-desc";

function Everyday() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // SEARCH, FILTER AND SORT STATES
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number>(5000);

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

  // GET SORT LABEL
  const getSortLabel = () => {
    return (
      sortOptions.find((option) => option.value === sortBy)?.label ||
      "Featured"
    );
  };

  // GET PRODUCTS FROM BACKEND
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get<Product[]>("/Product");

        // FILTER EVERYDAY CATEGORY
        const everydayProducts = response.data.filter(
          (product) =>
            product.category.trim().toLowerCase() === "everyday"
        );

        setProducts(everydayProducts);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Failed to load Everyday products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // FILTER AND SORT LOGIC
  const filterProducts = products
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase().trim());

      const matchesStock =
        !inStockOnly || (product.stock && product.left > 0);

      const matchesPrice = product.price <= maxPrice;

      return matchesSearch && matchesStock && matchesPrice;
    })
    .sort((a, b) => {
      switch (sortBy) {
        // FEATURED: ORIGINAL API ORDER
        case "featured":
          return 0;

        // MOST RELEVANT: NAMES STARTING WITH SEARCH QUERY FIRST
        case "relevant": {
          const query = searchQuery.trim().toLowerCase();

          if (!query) return 0;

          const aStarts = a.name.toLowerCase().startsWith(query);
          const bStarts = b.name.toLowerCase().startsWith(query);

          return Number(bStarts) - Number(aStarts);
        }

      
        // ALPHABETICALLY A-Z
        case "az":
          return a.name.localeCompare(b.name);

        // ALPHABETICALLY Z-A
        case "za":
          return b.name.localeCompare(a.name);

        // PRICE LOW TO HIGH
        case "price-asc":
          return a.price - b.price;

        // PRICE HIGH TO LOW
        case "price-desc":
          return b.price - a.price;

        default:
          return 0;
      }
    });

  // ADD TO CART
  const handleAddToCart = (product: Product) => {
    try {
      if (!product.stock || product.left <= 0) {
        message.error("Product is out of stock");
        return;
      }

      // GET EXISTING CART
      const existingCart: CartItem[] = JSON.parse(
        localStorage.getItem("cart") || "[]"
      );

      // CHECK EXISTING PRODUCT
      const existingProduct = existingCart.find(
        (item) => item.id === product.id
      );

      // CHECK STOCK LIMIT
      if (
        existingProduct &&
        existingProduct.quantity >= product.left
      ) {
        message.warning("Only limited stock available");
        return;
      }

      let updatedCart: CartItem[];

      if (existingProduct) {
        // INCREASE QUANTITY
        updatedCart = existingCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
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

      // SAVE CART IN LOCAL STORAGE
      localStorage.setItem("cart", JSON.stringify(updatedCart));

      // NOTIFY NAVBAR
      window.dispatchEvent(new Event("cartUpdated"));

      console.log("Cart saved:", updatedCart);

      message.success("Product added to cart successfully");
    } catch (error) {
      console.error("Cart Error:", error);
      message.error("Failed to add product");
    }
  };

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

        {/* PAGE HEADING */}
        <section className="pt-[12px]">
          <h2 className="text-[31px] font-bold text-[#360099]">
            Everyday
          </h2>

          <p className="text-[13px] text-gray-700 mt-1">
            {filterProducts.length} Products
          </p>
        </section>

        {/* SEARCH BAR */}
        <div className="mt-6">
          <input
            type="text"
            placeholder="Search Everyday products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-[42px] border border-gray-300 rounded-md px-4 text-sm outline-none focus:border-pink-500"
          />
        </div>

        {/* FILTER AND SORT */}
        <div className="mt-[30px] mb-[27px] flex justify-between items-center">

          {/* FILTER BUTTON */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowFilterPanel(!showFilterPanel)}
              className="text-[15px] font-medium border border-gray-300 px-4 py-2 rounded-md hover:border-black"
            >
              ⚙ Filter ⌄
            </button>

            {showFilterPanel && (
              <div className="absolute left-0 top-full mt-2 w-[230px] bg-white border border-gray-200 shadow-lg rounded-md p-4 z-50">

                <h3 className="font-semibold text-sm mb-3">
                  Filter Products
                </h3>

                {/* STOCK FILTER */}
                <label className="flex items-center gap-2 text-sm mb-4">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) =>
                      setInStockOnly(e.target.checked)
                    }
                  />
                  In Stock Only
                </label>

                {/* PRICE FILTER */}
                <label className="block text-sm font-medium mb-2">
                  Maximum Price: ₹{maxPrice}
                </label>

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

                {/* CLEAR FILTERS */}
                <button
                  type="button"
                  onClick={() => {
                    setInStockOnly(false);
                    setMaxPrice(5000);
                  }}
                  className="text-pink-600 text-sm mt-4 font-semibold"
                >
                  Clear Filters
                </button>

              </div>
            )}
          </div>

          {/* SORT DROPDOWN */}
          <div className="relative">

            <button
              type="button"
              onClick={() =>
                setShowSortDropdown(!showSortDropdown)
              }
              className="text-[14px] font-medium border border-gray-300 px-4 py-2 rounded-md hover:border-black"
            >
              Sort by: {getSortLabel()} ⌄
            </button>

            {showSortDropdown && (
              <div className="absolute right-0 top-full mt-2 w-[220px] bg-white border border-gray-200 shadow-lg rounded-xl z-50 overflow-hidden">

                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      setSortBy(option.value);
                      setShowSortDropdown(false);
                    }}
                    className={`block w-full text-left px-4 py-3 text-sm hover:bg-gray-100 ${
                      sortBy === option.value
                        ? "text-pink-500 font-semibold"
                        : "text-gray-800"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}

              </div>
            )}

          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <p className="text-center mt-10">
            Loading products...
          </p>
        )}

        {/* ERROR */}
        {error && (
          <p className="text-center text-red-500">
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
                    src={product.image || product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* PRODUCT DETAILS */}
                <div className="p-3">

                  <h3 className="text-[14px] font-semibold">
                    {product.name}
                  </h3>

                  {/* PRICE */}
                  <p className="text-[15px] font-bold mt-2">
                    ₹{product.price}
                  </p>

                  {/* STOCK */}
                  <p className="text-[12px] text-gray-500 mt-2">
                    Available: {product.left}
                  </p>

                  {/* STOCK STATUS */}
                  <p
                    className={`text-[12px] font-semibold mt-1 ${
                      !product.stock || product.left <= 0
                        ? "text-red-500"
                        : product.left <= 5
                        ? "text-orange-500"
                        : "text-green-600"
                    }`}
                  >
                    {!product.stock || product.left <= 0
                      ? "OUT OF STOCK"
                      : product.left <= 5
                      ? "LOW STOCK"
                      : "IN STOCK"}
                  </p>

                  {/* ADD TO CART */}
                  <button
                    type="button"
                    onClick={() => handleAddToCart(product)}
                    disabled={!product.stock || product.left <= 0}
                    className="w-full h-[39px] bg-[#e83f83] hover:bg-[#d82f72] text-white font-semibold text-[13px] mt-4 rounded-[5px] disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {product.stock && product.left > 0
                      ? "ADD TO CART"
                      : "OUT OF STOCK"}
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}

        {/* NO PRODUCTS */}
        {!loading && !error && filterProducts.length === 0 && (
          <p className="text-center mt-10 text-gray-500">
            No Everyday products found.
          </p>
        )}

      </main>
    </div>
  );
}

export default Everyday;