
import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";
import {message} from 'antd'
import { getCart, saveCart, type CartItem } from "../utils/cart";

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


type SortOption =
  | "featured"
  | "relevant"
  | "az"
  | "za"
  | "price-asc"
  | "price-desc";



function Fragrance() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);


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
  
    // GET SELECTED SORT LABEL
    const getSortLabel = () => {
      return (
        sortOptions.find((option) => option.value === sortBy)?.label ||
        "Featured"
      );
    };

  // ==========================
  // GET FRAGRANCE PRODUCTS
  // ==========================
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await API.get<Product[]>("/Product");

        const fragranceProducts = response.data.filter(
          (product) =>
            [
              "fragrance",
              "perfume",
              "eau de parfum",
              "eau de toilette",
              "body mist",
              "fragrance mist",
              "cologne",
            ].includes(
              product.category?.trim().toLowerCase() || ""
            )
        );

        setProducts(fragranceProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
        setError("Failed to load fragrance products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);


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

  // ==========================
  // ADD TO CART
  // ==========================
  const handleAddToCart = (product: Product) => {
    try {
      const existingCart: CartItem[] = getCart();

      const existingProduct = existingCart.find(
        (item) => item.id === product.id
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
            : item
        );
      } else {
        // ADD NEW PRODUCT
        const newItem: CartItem = {
          id: product.id,
          name: product.name,
          image: product.image || product.imageUrl || "",
          price: product.price,
          quantity: 1,
        };

        updatedCart = [...existingCart, newItem];
      }

      // SAVE CART
      saveCart(updatedCart);

      // alert("Product added to cart successfully!");
      message.success("Product added to cart sucesfully")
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
        <section className="pt-[12px]">
          <h2 className="text-[31px] font-bold text-[#360099]">
            Fragrance
          </h2>

          <p className="text-[13px] text-gray-700 mt-1">
            {products.length} Products
          </p>
        </section>

      {/* SEARCH BAR */}
        <div className="mt-6">
          <input
            type="text"
            placeholder="Search eye products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-[43px] border border-gray-300 rounded-md px-4 outline-none focus:border-pink-500"
          />
        </div>

        {/* FILTER AND SORT BUTTONS */}
        <div className="mt-[30px] mb-[20px] flex justify-between">

          {/* FILTER BUTTON */}
          <button
            onClick={() => setShowFilterPanel(!showFilterPanel)}
            className="text-[15px] font-medium"
          >
            ⚙ Filter {showFilterPanel ? "⌃" : "⌄"}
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

            {/* RESET FILTERS */}
            <button
              onClick={() => {
                setInStockOnly(false);
                setMaxPrice(5000);
                setSearchQuery("");
              }}
              className="text-sm text-pink-600 underline mt-4"
            >
              Clear Filters
            </button>

          </div>
        )}

        {/* LOADING */}
        {loading && (
          <p className="text-center mt-10">
            Loading eyes products...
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
                      product.stock === false ||
                      (product.left !== undefined &&
                        product.left <= 0)
                    }
                    className="w-full h-[39px] bg-[#e83f83] hover:bg-[#d82f72] text-white font-semibold text-[13px] mt-4 rounded-[5px] disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {product.stock === false ||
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
            No Eyes products found.
          </p>
        )}

      </main>
    </div>
  );
}
export default Fragrance;


