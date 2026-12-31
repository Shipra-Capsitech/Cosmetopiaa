
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import API from "../api/axios";
import { getCart, type CartItem } from "../utils/cart";

interface Address {
  fullName: string;
  phone: string;
  addressLine: string;
  city: string;
  state: string;
  pincode: string;
}

function Checkout() {
  const navigate = useNavigate();

  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [address, setAddress] = useState<Address>({
    fullName: "",
    phone: "",
    addressLine: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("COD");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/Login");
      return;
    }

    const updateCart = () => {
      const currentCart = getCart();
      setCart(currentCart);
    };

    updateCart();

    window.addEventListener("cartUpdated", updateCart);
    window.addEventListener("storage", updateCart);

    return () => {
      window.removeEventListener("cartUpdated", updateCart);
      window.removeEventListener("storage", updateCart);
    };
  }, [navigate]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setAddress((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleCheckout = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login first");
      navigate("/Login");
      return;
    }

    if (cart.length === 0) {
      setError("Your cart is empty");
      return;
    }

    if (!/^[0-9]{10}$/.test(address.phone.trim())) {
      setError("Enter a valid 10-digit phone number");
      return;
    }

    if (!/^[0-9]{6}$/.test(address.pincode.trim())) {
      setError("Enter a valid 6-digit pincode");
      return;
    }

    if (!address.fullName.trim()) {
      setError("Please enter your full name");
      return;
    }

    if (!address.addressLine.trim()) {
      setError("Please enter your address");
      return;
    }

    if (!address.city.trim()) {
      setError("Please enter your city");
      return;
    }

    if (!address.state.trim()) {
      setError("Please enter your state");
      return;
    }

    setLoading(true);

    try {
      const response = await API.post("/Checkout", {
        address: {
          fullName: address.fullName.trim(),
          phone: address.phone.trim(),
          addressLine: address.addressLine.trim(),
          city: address.city.trim(),
          state: address.state.trim(),
          pincode: address.pincode.trim(),
        },
        paymentMethod: paymentMethod,
      });

      console.log("Order created:", response.data);

      setSuccess("Order placed successfully!");

      localStorage.removeItem("cart");

      window.dispatchEvent(new Event("cartUpdated"));

      setCart([]);

      setTimeout(() => {
        navigate("/User");
      }, 1500);
    } catch (err: unknown) {
      console.error("Checkout failed:", err);

      if (axios.isAxiosError(err)) {
        console.log("Status:", err.response?.status);
        console.log("Backend Error:", err.response?.data);

        const backendMessage =
          err.response?.data?.message ||
          err.response?.data?.title ||
          err.response?.data?.error;

        if (backendMessage) {
          setError(backendMessage);
        } else if (err.response?.status === 400) {
          setError(
            "Checkout request is invalid. Please check your address, payment method and cart."
          );
        } else if (err.response?.status === 401) {
          setError(
            "Your login session has expired. Please login again."
          );

          localStorage.removeItem("token");
          navigate("/Login");
        } else {
          setError("Failed to place order. Please try again.");
        }
      } else {
        setError("Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#d9cdb8] bg-[#fffdf7] px-4 py-3 text-[#30204b] placeholder:text-[#a69b89] outline-none transition focus:border-[#896a32] focus:ring-2 focus:ring-[#896a32]/15";

  const labelClass =
    "mb-2 block text-sm font-semibold tracking-wide text-[#30204b]";

  return (
    <div
      className="min-h-screen bg-[#fffbed] px-4 py-10 text-[#30204b] sm:px-8"
      style={{
        backgroundImage:
          "radial-gradient(#ded5c5 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      {/* PAGE HEADER */}
      <div className="mx-auto mb-10 max-w-6xl text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.35em] text-[#896a32]">
          Cosmetopia
        </p>

        <h1 className="font-serif text-4xl font-bold italic text-[#30204b] sm:text-5xl">
          Checkout
        </h1>

        <p className="mt-3 text-sm text-[#81745f]">
          Almost there! Complete your order below.
        </p>

        <div className="mx-auto mt-5 h-[2px] w-20 bg-[#896a32]" />
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="mx-auto mb-5 max-w-6xl rounded-xl border border-red-200 bg-red-50 p-4 text-center text-sm text-red-700 shadow-sm">
          {error}
        </div>
      )}

      {/* SUCCESS MESSAGE */}
      {success && (
        <div className="mx-auto mb-5 max-w-6xl rounded-xl border border-green-200 bg-green-50 p-4 text-center text-sm text-green-700 shadow-sm">
          {success}
        </div>
      )}

      {/* MAIN GRID */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 lg:grid-cols-2">

        {/* DELIVERY ADDRESS */}
        <form
          id="checkout-form"
          onSubmit={handleCheckout}
          className="rounded-2xl border border-[#e2d7c4] bg-[#fffdf7] p-6 shadow-[0_8px_30px_rgba(48,32,75,0.07)] sm:p-8"
        >
          <div className="mb-7 border-b border-[#e2d7c4] pb-5">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#896a32]">
              Step 01
            </p>

            <h2 className="font-serif text-2xl font-bold text-[#30204b]">
              Delivery Address
            </h2>

            <p className="mt-2 text-sm text-[#81745f]">
              Enter your details for a smooth delivery.
            </p>
          </div>

          {/* FULL NAME */}
          <div className="mb-5">
            <label htmlFor="fullName" className={labelClass}>
              Full Name
            </label>

            <input
              id="fullName"
              type="text"
              name="fullName"
              value={address.fullName}
              onChange={handleChange}
              required
              className={inputClass}
              placeholder="Enter full name"
            />
          </div>

          {/* PHONE */}
          <div className="mb-5">
            <label htmlFor="phone" className={labelClass}>
              Phone Number
            </label>

            <input
              id="phone"
              type="text"
              name="phone"
              value={address.phone}
              onChange={handleChange}
              required
              maxLength={10}
              className={inputClass}
              placeholder="Enter 10-digit phone number"
            />
          </div>

          {/* ADDRESS */}
          <div className="mb-5">
            <label htmlFor="addressLine" className={labelClass}>
              Address
            </label>

            <input
              id="addressLine"
              type="text"
              name="addressLine"
              value={address.addressLine}
              onChange={handleChange}
              required
              className={inputClass}
              placeholder="House number, street, area"
            />
          </div>

          {/* CITY */}
          <div className="mb-5">
            <label htmlFor="city" className={labelClass}>
              City
            </label>

            <input
              id="city"
              type="text"
              name="city"
              value={address.city}
              onChange={handleChange}
              required
              className={inputClass}
              placeholder="Enter city"
            />
          </div>

          {/* STATE */}
          <div className="mb-5">
            <label htmlFor="state" className={labelClass}>
              State
            </label>

            <input
              id="state"
              type="text"
              name="state"
              value={address.state}
              onChange={handleChange}
              required
              className={inputClass}
              placeholder="Enter state"
            />
          </div>

          {/* PINCODE */}
          <div className="mb-5">
            <label htmlFor="pincode" className={labelClass}>
              Pincode
            </label>

            <input
              id="pincode"
              type="text"
              name="pincode"
              value={address.pincode}
              onChange={handleChange}
              required
              maxLength={6}
              className={inputClass}
              placeholder="Enter 6-digit pincode"
            />
          </div>

          {/* PAYMENT METHOD */}
          <div className="mt-8 border-t border-[#e2d7c4] pt-6">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#896a32]">
              Step 02
            </p>

            <h2 className="mb-5 font-serif text-2xl font-bold text-[#30204b]">
              Payment Method
            </h2>

            <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-[#d9cdb8] bg-[#f7f1e5] p-4 transition hover:border-[#896a32]">
              <input
                type="radio"
                name="payment"
                value="COD"
                checked={paymentMethod === "COD"}
                onChange={(e) =>
                  setPaymentMethod(e.target.value)
                }
                className="h-4 w-4 accent-[#896a32]"
              />

              <div>
                <span className="block font-semibold text-[#30204b]">
                  Cash on Delivery
                </span>

                <span className="mt-1 block text-xs text-[#81745f]">
                  Pay when your order arrives.
                </span>
              </div>
            </label>
          </div>
        </form>

        {/* ORDER SUMMARY */}
        <div className="h-fit rounded-2xl border border-[#e2d7c4] bg-[#fffdf7] p-6 shadow-[0_8px_30px_rgba(48,32,75,0.07)] sm:p-8">
          <div className="mb-7 border-b border-[#e2d7c4] pb-5">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#896a32]">
              Step 03
            </p>

            <h2 className="font-serif text-2xl font-bold text-[#30204b]">
              Order Summary
            </h2>

            <p className="mt-2 text-sm text-[#81745f]">
              Review your items before placing the order.
            </p>
          </div>

          {/* EMPTY CART */}
          {cart.length === 0 ? (
            <div className="py-10 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#eee4d0] text-3xl text-[#896a32]">
                ♡
              </div>

              <p className="mb-5 text-sm text-[#81745f]">
                Your cart is empty.
              </p>

              <button
                type="button"
                onClick={() => navigate("/")}
                className="rounded-xl bg-[#896a32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#725522]"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            /* CART ITEMS */
            cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 border-b border-[#e8dfd0] py-5"
              >
                <div className="min-w-0">
                  <h3 className="font-semibold text-[#30204b]">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-sm text-[#81745f]">
                    Quantity: {item.quantity}
                  </p>

                  <p className="mt-1 text-sm text-[#81745f]">
                    Price: ₹{item.price.toFixed(2)}
                  </p>
                </div>

                <p className="whitespace-nowrap font-semibold text-[#896a32]">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))
          )}

          {/* TOTAL */}
          <div className="mt-7 flex items-center justify-between border-t border-[#e2d7c4] pt-5 text-lg font-bold">
            <span>Total Amount</span>

            <span className="text-xl text-[#896a32]">
              ₹{totalAmount.toFixed(2)}
            </span>
          </div>

          {/* PLACE ORDER BUTTON */}
          <button
            type="submit"
            form="checkout-form"
            disabled={
              loading ||
              cart.length === 0 ||
              !!success
            }
            className="mt-7 w-full rounded-xl bg-[#896a32] py-4 font-semibold tracking-wide text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-[#725522] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>

          <p className="mt-4 text-center text-xs text-[#948873]">
            Thank you for shopping with Cosmetopia ♡
          </p>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
