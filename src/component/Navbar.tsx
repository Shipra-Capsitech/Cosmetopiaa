
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Search,
  ShoppingBag,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Sidebar } from "primereact/sidebar";
import API from "../api/axios";
import {
  getCart,
  saveCart,
  removeFromCart,
  type CartItem,
} from "../utils/cart";

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image?: string;
  imageUrl?: string;
}

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const [visible, setVisible] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchVisible, setSearchVisible] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  // FETCH PRODUCTS
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await API.get("/Product");

        setProducts(
          Array.isArray(response.data)
            ? response.data
            : response.data.products || []
        );
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // FILTER PRODUCTS
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      ?.toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesCategory =
      category === "All" ||
      product.category?.toLowerCase() === category.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  // CART UPDATE
  useEffect(() => {
    const updateCart = () => setCart(getCart());

    updateCart();

    window.addEventListener("cartUpdated", updateCart);
    window.addEventListener("storage", updateCart);

    return () => {
      window.removeEventListener("cartUpdated", updateCart);
      window.removeEventListener("storage", updateCart);
    };
  }, []);

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");

    setVisible(false);
    setMobileMenu(false);

    navigate("/login");
    window.location.reload();
  };

  // QUANTITY UPDATE
  const changeQuantity = (id: string, change: number) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + change }
          : item
      )
      .filter((item) => item.quantity > 0);

    saveCart(updatedCart);
  };

  // REMOVE PRODUCT
  const handleRemove = (id: string) => {
    removeFromCart(id);
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // OPEN PRODUCT
  const handleProductClick = (product: Product) => {
    setSearchVisible(false);
    setSearch("");
    setCategory("All");
    navigate(`/Product/${product.id}`);
  };

  // NAVIGATION
  const handleNavigation = (path: string) => {
    setMobileMenu(false);
    navigate(path);
  };

  const categories = [
    "All",
    "Face",
    "Lips",
    "Eyes",
    "Hair",
    "Fragrance",
    "Everyday",
  ];

  return (
    <>
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 w-full border-b-2 border-[#29144f] bg-[#fffdf2] shadow-sm">

        <div className="mx-auto flex h-[70px] w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">

          {/* LOGO */}
          <button
            type="button"
            onClick={() => handleNavigation("/")}
            className="shrink-0 font-serif text-2xl font-bold italic tracking-tight text-[#8a682d] transition hover:text-pink-500 sm:text-3xl"
          >
            Cosmetopia
          </button>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden lg:block">
            <ul className="flex items-center gap-7 text-xs font-extrabold tracking-[0.12em] text-[#29144f] xl:gap-9">

              {[
                ["HOME", "/"],
                ["ABOUT", "/About"],
                ["SERVICE", "/Service"],
                ["CONTACT", "/Contact"],
              ].map(([label, path]) => (
                <li key={label}>
                  <button
                    onClick={() => handleNavigation(path)}
                    className="relative py-2 transition hover:text-pink-500 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-pink-500 after:transition-all hover:after:w-full"
                  >
                    {label}
                  </button>
                </li>
              ))}

            </ul>
          </nav>

          {/* AUTH BUTTONS */}
          <div className="hidden items-center gap-3 lg:flex">

            {token ? (
              <>
                <button
                  onClick={() =>
                    navigate(
                      role?.toLowerCase() === "admin"
                        ? "/dashboard"
                        : "/User"
                    )
                  }
                  className="rounded-full border border-[#29144f] px-4 py-2 text-xs font-bold text-[#29144f] transition hover:bg-yellow-300"
                >
                  DASHBOARD
                </button>

                <button
                  onClick={handleLogout}
                  className="rounded-full bg-pink-500 px-4 py-2 text-xs font-bold text-white transition hover:bg-[#29144f]"
                >
                  LOGOUT
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigate("/login")}
                  className="rounded-full border border-[#8a682d] px-4 py-2 text-xs font-bold text-[#29144f] transition hover:bg-yellow-300"
                >
                  Login
                </button>

                <button
                  onClick={() => navigate("/Register")}
                  className="rounded-full border border-[#8a682d] bg-[#8a682d] px-4 py-2 text-xs font-bold text-white transition hover:border-pink-500 hover:bg-pink-500"
                >
                  Register
                </button>
              </>
            )}

          </div>

          {/* SEARCH AND CART */}
          <div className="ml-auto flex shrink-0 items-center gap-4 text-[#29144f] lg:ml-0">

            <button
              type="button"
              onClick={() => {
                setSearchVisible(!searchVisible);
                setMobileMenu(false);
              }}
              className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-[#fbd9e7] hover:text-pink-500"
              aria-label="Search products"
            >
              <Search size={20} />
            </button>

            <button
              type="button"
              onClick={() => setVisible(true)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-[#fbd9e7] hover:text-pink-500"
              aria-label="Open shopping cart"
            >
              <ShoppingBag size={20} />

              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#8a682d] px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => {
                setMobileMenu(!mobileMenu);
                setSearchVisible(false);
              }}
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#29144f] transition hover:bg-[#fbd9e7] lg:hidden"
              aria-label={mobileMenu ? "Close menu" : "Open menu"}
            >
              {mobileMenu ? <X size={24} /> : <Menu size={24} />}
            </button>

          </div>
        </div>

        {/* MOBILE MENU */}
        {mobileMenu && (
          <div className="border-t-2 border-[#29144f] bg-[#fffdf2] px-5 py-6 shadow-lg lg:hidden">

            <nav className="flex flex-col gap-5 text-sm font-extrabold tracking-wider text-[#29144f]">

              {[
                ["HOME", "/"],
                ["ABOUT", "/About"],
                ["SERVICE", "/Service"],
                ["CONTACT", "/Contact"],
              ].map(([label, path]) => (
                <button
                  key={label}
                  onClick={() => handleNavigation(path)}
                  className="text-left transition hover:translate-x-1 hover:text-pink-500"
                >
                  {label}
                </button>
              ))}

              <div className="border-t border-[#e8c9d9]" />

              {token ? (
                <>
                  <button
                    onClick={() =>
                      handleNavigation(
                        role?.toLowerCase() === "admin"
                          ? "/dashboard"
                          : "/User"
                      )
                    }
                    className="text-left text-pink-500"
                  >
                    DASHBOARD
                  </button>

                  <button
                    onClick={handleLogout}
                    className="rounded-full border-2 border-[#29144f] bg-pink-500 px-4 py-3 font-bold text-[#29144f]"
                  >
                    LOGOUT
                  </button>
                </>
              ) : (
                <div className="flex gap-3">
                  <button
                    onClick={() => handleNavigation("/login")}
                    className="flex-1 rounded-full border-2 border-[#8a682d] py-3 font-bold text-[#29144f] transition hover:bg-yellow-300"
                  >
                    Login
                  </button>

                  <button
                    onClick={() => handleNavigation("/Register")}
                    className="flex-1 rounded-full bg-[#8a682d] py-3 font-bold text-white transition hover:bg-pink-500"
                  >
                    Register
                  </button>
                </div>
              )}

            </nav>
          </div>
        )}

        {/* SEARCH PANEL */}
        {searchVisible && (
          <div className="absolute left-0 top-full z-40 w-full border-t-2 border-[#29144f] bg-[#fffdf2] p-4 shadow-xl sm:p-6">

            <div className="mx-auto w-full max-w-3xl">

              {/* SEARCH INPUT */}
              <div className="flex items-center rounded-full border-2 border-[#29144f] bg-white px-4 focus-within:border-pink-500">

                <Search className="shrink-0 text-pink-500" size={19} />

                <input
                  type="text"
                  placeholder="Search lipstick, mascara, foundation..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-[#29144f] outline-none placeholder:text-[#998ba5]"
                  autoFocus
                />

                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="text-xs font-bold text-pink-500 hover:text-[#29144f]"
                  >
                    Clear
                  </button>
                )}

              </div>

              {/* CATEGORY FILTER */}
              <div className="mt-5 flex gap-2 overflow-x-auto pb-2">

                {categories.map((item) => (
                  <button
                    key={item}
                    onClick={() => setCategory(item)}
                    className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition ${
                      category === item
                        ? "border-[#29144f] bg-pink-500 text-[#29144f]"
                        : "border-[#e8c9d9] bg-white text-[#29144f] hover:bg-yellow-300"
                    }`}
                  >
                    {item}
                  </button>
                ))}

              </div>

              {/* SEARCH RESULTS */}
              {search.trim() !== "" && (
                <div className="mt-5 max-h-[50vh] overflow-y-auto">

                  <h3 className="mb-3 text-sm font-black text-[#29144f]">
                    SEARCH RESULTS ({filteredProducts.length})
                  </h3>

                  {loading ? (
                    <p className="py-4 text-sm text-[#665a78]">
                      Loading products...
                    </p>
                  ) : filteredProducts.length === 0 ? (
                    <p className="py-4 text-sm text-[#665a78]">
                      No products found.
                    </p>
                  ) : (
                    filteredProducts.map((product) => (
                      <button
                        type="button"
                        key={product.id}
                        onClick={() => handleProductClick(product)}
                        className="flex w-full items-center gap-4 border-b border-[#e8c9d9] p-3 text-left transition hover:bg-[#fbd9e7]/50"
                      >

                        <img
                          src={
                            product.imageUrl ||
                            product.image ||
                            "/placeholder.png"
                          }
                          alt={product.name}
                          className="h-14 w-14 shrink-0 rounded-xl border border-[#e8c9d9] bg-white object-cover"
                        />

                        <div className="min-w-0 flex-1">
                          <h4 className="break-words text-sm font-bold text-[#29144f]">
                            {product.name}
                          </h4>

                          <p className="text-xs text-[#887b9d]">
                            {product.category}
                          </p>
                        </div>

                        <p className="shrink-0 text-sm font-black text-pink-500">
                          ₹{product.price}
                        </p>

                      </button>
                    ))
                  )}

                </div>
              )}

              <button
                onClick={() => {
                  setSearchVisible(false);
                  setSearch("");
                  setCategory("All");
                }}
                className="mt-5 text-xs font-bold text-pink-500 transition hover:text-[#29144f]"
              >
                ✕ CLOSE SEARCH
              </button>

            </div>
          </div>
        )}

      </header>

      {/* CART SIDEBAR */}
      <Sidebar
        visible={visible}
        position="right"
        onHide={() => setVisible(false)}
        className="w-full bg-[#fffdf2] sm:w-[420px]"
        header={
          <h2 className="font-serif text-xl font-bold text-[#29144f]">
            My Shopping Cart ({cartCount})
          </h2>
        }
      >

        {cart.length === 0 ? (
          <div className="mt-20 flex flex-col items-center justify-center">

            <ShoppingBag size={55} className="mb-4 text-pink-300" />

            <p className="font-bold text-[#29144f]">
              Your cart is empty
            </p>

            <p className="mt-2 text-sm text-[#887b9d]">
              Add something beautiful!
            </p>

            <button
              onClick={() => {
                setVisible(false);
                navigate("/Lips");
              }}
              className="mt-6 rounded-full bg-pink-500 px-6 py-3 text-sm font-bold text-[#29144f] transition hover:bg-yellow-300"
            >
              EXPLORE PRODUCTS →
            </button>

          </div>
        ) : (
          <div className="flex min-h-full flex-col">

            <div className="flex-1">

              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 border-b border-[#e8c9d9] py-5"
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-xl border border-[#e8c9d9] bg-white object-cover"
                  />

                  <div className="min-w-0 flex-1">

                    <h3 className="break-words text-sm font-bold text-[#29144f]">
                      {item.name}
                    </h3>

                    <p className="mt-1 font-black text-pink-500">
                      ₹{item.price}
                    </p>

                    <div className="mt-3 flex items-center gap-3">

                      <button
                        onClick={() => changeQuantity(item.id, -1)}
                        className="rounded-lg border border-[#29144f] bg-[#fbd9e7] px-3 py-1 font-bold text-[#29144f] hover:bg-pink-300"
                      >
                        -
                      </button>

                      <span className="font-bold text-[#29144f]">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => changeQuantity(item.id, 1)}
                        className="rounded-lg border border-[#29144f] bg-[#fbd9e7] px-3 py-1 font-bold text-[#29144f] hover:bg-pink-300"
                      >
                        +
                      </button>

                    </div>

                    <button
                      onClick={() => handleRemove(item.id)}
                      className="mt-3 text-xs font-bold text-red-500 hover:underline"
                    >
                      REMOVE
                    </button>

                  </div>

                </div>
              ))}

            </div>

            {/* CART TOTAL */}
            <div className="mt-5 border-t-2 border-[#29144f] pt-5">

              <div className="mb-5 flex items-center justify-between text-lg font-black text-[#29144f]">

                <span>Total:</span>

                <span className="text-pink-500">
                  ₹{totalPrice.toFixed(2)}
                </span>

              </div>

              <button
                onClick={() => {
                  setVisible(false);
                  navigate("/Checkout");
                }}
                className="w-full rounded-full border-2 border-[#29144f] bg-pink-500 py-3 font-black text-[#29144f] transition hover:-translate-y-1 hover:bg-yellow-300 hover:shadow-[4px_4px_0px_#29144f]"
              >
                PROCEED TO CHECKOUT →
              </button>

            </div>

          </div>
        )}

      </Sidebar>
    </>
  );
}

export default Navbar;
