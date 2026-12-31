import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import API from "../api/axios";
import type { CartItem } from "../utils/cart";

interface Address {
  fullName: string;
  phone: string;
  addressLine: string;
  city: string;
  state: string;
  pincode: string;
}

interface CheckoutData {
  address: Address;
  paymentMethod: string;
}

function Cart() {
  const navigate = useNavigate();

  // React Query Client
  const queryClient = useQueryClient();

  const token = localStorage.getItem("token");

  // Address State
  const [address, setAddress] = useState<Address>({
    fullName: "",
    phone: "",
    addressLine: "",
    city: "",
    state: "",
    pincode: "",
  });

  // Payment Method State
  const [paymentMethod, setPaymentMethod] = useState("COD");

  // Error and Success Messages
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // --------------------------------
  // 1. GET CART DATA USING useQuery
  // --------------------------------

  const {
    data: cart = [],
    isLoading,
    isError,
  } = useQuery<CartItem[]>({
    queryKey: ["cart"],

    queryFn: async () => {
      const response = await API.get("/Cart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data;
    },

    enabled: !!token,
  });

  // --------------------------------
  // CHECKOUT API USING useMutation
  // --------------------------------

  const checkoutMutation = useMutation({
    mutationFn: async (checkoutData: CheckoutData) => {
      const currentToken = localStorage.getItem("token");

      const response = await API.post("/Checkout", checkoutData, {
        headers: {
          Authorization: `Bearer ${currentToken}`,
        },
      });

      return response.data;
    },

    // API SUCCESS
    onSuccess: (data) => {
      console.log("Checkout Successful:", data);

      setSuccess("Order placed successfully!");
      setError("");

      // Clear Local Cart
      localStorage.removeItem("cart");

      // Update Navbar Cart
      window.dispatchEvent(new Event("cartUpdated"));

      // Refresh Cart Query
      queryClient.invalidateQueries({
        queryKey: ["cart"],
      });

      // Navigate to Order Page
      setTimeout(() => {
        navigate("/Order");
      }, 1000);
    },

    // API ERROR
    onError: (err: any) => {
      console.error("Checkout Error:", err);

      console.error("Backend Response:", err?.response?.data);

      if (err?.response?.data?.errors) {
        console.error("Validation Errors:", err.response.data.errors);
      }

      setError(
        err?.response?.data?.message || "Checkout failed. Please try again.",
      );

      setSuccess("");
    },
  });

  // --------------------------------
  // 3. REDIRECT IF TOKEN NOT AVAILABLE
  // --------------------------------

  useEffect(() => {
    if (!token) {
      navigate("/Login");
    }
  }, [token, navigate]);

  // --------------------------------
  // 4. HANDLE ADDRESS INPUT
  // --------------------------------

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // --------------------------------
  // 5. CALCULATE TOTAL
  // --------------------------------

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // --------------------------------
  // 6. HANDLE CHECKOUT
  // --------------------------------

  const handleCheckout = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const currentToken = localStorage.getItem("token");

    // Check Token
    if (!currentToken) {
      navigate("/Login");
      return;
    }

    // Check Cart
    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    // Address Validation
    if (
      !address.fullName.trim() ||
      !address.phone.trim() ||
      !address.addressLine.trim() ||
      !address.city.trim() ||
      !address.state.trim() ||
      !address.pincode.trim()
    ) {
      setError("Please fill all address fields.");
      return;
    }

    // Phone Validation
    if (!/^[0-9]{10}$/.test(address.phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    // Pincode Validation
    if (!/^[0-9]{6}$/.test(address.pincode)) {
      setError("Please enter a valid 6-digit pincode.");
      return;
    }

    // Checkout Payload
    const checkoutData: CheckoutData = {
      address: {
        fullName: address.fullName,
        phone: address.phone,
        addressLine: address.addressLine,
        city: address.city,
        state: address.state,
        pincode: address.pincode,
      },

      paymentMethod: paymentMethod,
    };

    console.log("Checkout Data:", checkoutData);

    // CALL MUTATION
    checkoutMutation.mutate(checkoutData);
  };

  // --------------------------------
  // 7. LOADING UI
  // --------------------------------

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-xl">Loading Cart...</p>
      </div>
    );
  }

  // --------------------------------
  // 8. ERROR UI
  // --------------------------------

  if (isError) {
    return (
      <div className="text-center py-10">
        <p className="text-red-500">Unable to load cart.</p>
      </div>
    );
  }

  // --------------------------------
  // 9. MAIN CHECKOUT UI
  // --------------------------------

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">Checkout</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* ADDRESS FORM */}

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-5">Delivery Address</h2>

            <form onSubmit={handleCheckout}>
              <div className="space-y-4">
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={address.fullName}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3"
                />

                <input
                  type="text"
                  name="phone"
                  placeholder="Phone Number"
                  value={address.phone}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3"
                />

                <input
                  type="text"
                  name="addressLine"
                  placeholder="Address"
                  value={address.addressLine}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3"
                />

                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={address.city}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3"
                />

                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  value={address.state}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3"
                />

                <input
                  type="text"
                  name="pincode"
                  placeholder="Pincode"
                  value={address.pincode}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3"
                />
              </div>

              {/* PAYMENT METHOD */}

              <h2 className="text-xl font-semibold mt-6 mb-4">
                Payment Method
              </h2>

              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={paymentMethod === "COD"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Cash on Delivery
              </label>

              {/* ERROR MESSAGE */}

              {error && <p className="text-red-500 mt-4">{error}</p>}

              {/* SUCCESS MESSAGE */}

              {success && <p className="text-green-600 mt-4">{success}</p>}

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                disabled={checkoutMutation.isPending}
                className="w-full bg-pink-600 text-white py-3 rounded-lg mt-6 hover:bg-pink-700 disabled:bg-gray-400"
              >
                {checkoutMutation.isPending
                  ? "Placing Order..."
                  : "Place Order"}
              </button>
            </form>
          </div>

          {/* ORDER SUMMARY */}

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-5">Order Summary</h2>

            {cart.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between border-b pb-3"
                  >
                    <div>
                      <p className="font-medium">{item.name}</p>

                      <p className="text-gray-500 text-sm">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <p className="font-semibold">
                      ₹{item.price * item.quantity}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-between mt-6 text-lg font-bold">
              <span>Total Amount</span>

              <span>₹{total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
