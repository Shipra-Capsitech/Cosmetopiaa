import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

// USER TYPE
interface UserData {
  userId: string;
  username: string;
  email: string;
}

// ORDER ITEM TYPE
interface OrderItem {
  id?: string;
  productId?: string;
  productName: string;
  imageUrl?: string;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
}

// ORDER TYPE
interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  paymentMethod: string;
  orderStatus: string;
  totalAmount: number;
  createdAt: string;
}

function User() {
  const [user, setUser] = useState<UserData | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // GET USER + ORDERS
  useEffect(() => {
    const getData = async () => {
      try {
        const token = localStorage.getItem("token");
        const userId = localStorage.getItem("userId");

        if (!token || !userId) {
          setError("Please login again.");
          setLoading(false);
          return;
        }

        // GET USER
        const userResponse = await API.get(
          `/auth/GetMe?id=${userId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setUser(userResponse.data);

        // GET ORDERS
        const orderResponse = await API.get("/Order", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        // FILTER LOGGED-IN USER ORDERS
        const myOrders = orderResponse.data.filter(
          (order: Order) => order.userId === userId
        );

        setOrders(myOrders);
      } catch (error: any) {
        console.error(error);

        setError(
          error.response?.data?.message ||
            "Data load nahi ho raha."
        );
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, []);

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("role");
    localStorage.removeItem("userName");

    navigate("/login");
  };

  // LOADING
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8f4e9] px-4">
        <h2 className="text-lg sm:text-xl font-bold text-[#89652d]">
          Loading...
        </h2>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-[#f8f4e9] text-[#30271d]"
      style={{
        backgroundImage: "radial-gradient(#ded5c5 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >

      {/* MOBILE HEADER */}
      <header className="lg:hidden border-b-2 border-[#89652d] bg-[#fffdf7] shadow-[0_3px_0px_#89652d] px-4 py-4 flex items-center justify-between">
        <Link to="/">
          <h1 className="text-2xl font-bold italic text-[#89652d]">
            Cosmetopia
          </h1>
        </Link>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-2xl text-[#30271d] px-2 rounded-lg hover:bg-[#f5ead8]"
          aria-label="Toggle navigation"
        >
          {sidebarOpen ? "✕" : "☰"}
        </button>
      </header>

      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside
          className={`
          fixed lg:sticky top-0 left-0 z-40
          w-64 h-screen border-r-2 border-[#89652d]
          bg-[#fffdf7] shadow-[5px_0px_0px_#89652d] p-6
          transform transition-transform duration-300
          lg:translate-x-0 lg:flex-shrink-0
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        >
          <Link to="/" onClick={() => setSidebarOpen(false)}>
            <h1 className="text-3xl font-bold italic text-[#89652d]">
              Cosmetopia
            </h1>
          </Link>

          <div className="mt-10 space-y-3">

            <Link
              to="/user"
              onClick={() => setSidebarOpen(false)}
              className="block border-2 border-[#89652d] bg-[#89652d] text-white px-4 py-3 rounded-xl shadow-[3px_3px_0px_#ded5c5] font-semibold"
            >
              My Orders
            </Link>

            <Link
              to="/UserProfile"
              onClick={() => setSidebarOpen(false)}
              className="block border-2 border-transparent text-[#30271d] px-4 py-3 rounded-xl hover:border-[#89652d] hover:bg-[#f5ead8] transition"
            >
              Profile
            </Link>

            <Link
              to="/"
              onClick={() => setSidebarOpen(false)}
              className="block border-2 border-transparent text-[#30271d] px-4 py-3 rounded-xl hover:border-[#89652d] hover:bg-[#f5ead8] transition"
            >
              Products
            </Link>

            <button
              onClick={logout}
              className="block w-full text-left border-2 border-transparent text-[#30271d] px-4 py-3 rounded-xl hover:border-red-400 hover:bg-red-50 hover:text-red-500 transition"
            >
              Logout
            </button>

          </div>
        </aside>

        {/* MOBILE SIDEBAR OVERLAY */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-[#30271d]/50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* MAIN CONTENT */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 md:p-8">

          {/* PAGE TITLE */}
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#30271d] mb-6 sm:mb-8">
            User Dashboard
          </h1>

          {/* ERROR */}
          {error && (
            <div className="bg-red-50 border-2 border-red-300 text-red-600 p-3 sm:p-4 rounded-xl mb-6 text-sm sm:text-base">
              {error}
            </div>
          )}

          {/* USER INFORMATION */}
          {user && (
            <div className="bg-[#fffdf7] border-2 border-[#89652d] p-4 sm:p-6 rounded-2xl shadow-[4px_4px_0px_#89652d] mb-6 sm:mb-8">

              <h2 className="text-xl sm:text-2xl font-bold mb-5 text-[#30271d]">
                My Profile
              </h2>

              <div className="space-y-3 text-sm sm:text-base break-words text-[#665e52]">
                <p>
                  <b className="text-[#30271d]">Username:</b> {user.username}
                </p>

                <p>
                  <b className="text-[#30271d]">Email:</b> {user.email}
                </p>

                <p>
                  <b className="text-[#30271d]">Customer ID:</b> {user.userId}
                </p>
              </div>

            </div>
          )}

          {/* ORDERS TITLE */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">

            <h2 className="text-xl sm:text-2xl font-extrabold text-[#30271d]">
              My Orders
            </h2>

            <span className="bg-[#f5ead8] border border-[#89652d] text-[#30271d] px-4 py-2 rounded-full text-sm font-bold w-fit">
              {orders.length} Orders
            </span>

          </div>

          {/* NO ORDERS */}
          {orders.length === 0 && (
            <div className="bg-[#fffdf7] border-2 border-[#89652d] p-6 sm:p-8 rounded-2xl shadow-[4px_4px_0px_#89652d] text-center">

              <h3 className="text-lg sm:text-xl font-bold text-[#30271d]">
                No Orders Found
              </h3>

              <p className="text-[#665e52] mt-2 text-sm sm:text-base">
                You have not placed any orders yet.
              </p>

              <Link
                to="/"
                className="inline-block mt-5 border-2 border-[#89652d] bg-[#89652d] text-white px-6 py-2 rounded-xl font-semibold shadow-[3px_3px_0px_#ded5c5] hover:bg-[#30271d] transition"
              >
                Shop Now
              </Link>

            </div>
          )}

          {/* ORDERS */}
          <div className="space-y-5 sm:space-y-6">

            {orders.map((order) => (

              <div
                key={order.id}
                className="bg-[#fffdf7] border-2 border-[#89652d] p-4 sm:p-6 rounded-2xl shadow-[4px_4px_0px_#89652d] min-w-0"
              >

                {/* ORDER HEADER */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 border-b-2 border-[#ded5c5] pb-4 mb-5">

                  <div className="min-w-0">
                    <h3 className="font-bold text-sm sm:text-base break-all text-[#30271d]">
                      Order ID: #{order.id}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#665e52] mt-1">
                      Date:{" "}
                      {new Date(order.createdAt).toLocaleDateString("en-IN")}
                    </p>
                  </div>

                  <span className="bg-[#e5f6e9] border border-green-300 text-green-700 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold w-fit">
                    {order.orderStatus}
                  </span>

                </div>

                {/* PRODUCTS */}
                <div className="space-y-4">

                  {order.items.map((item, index) => (

                    <div
                      key={item.id || item.productId || index}
                      className="flex flex-col xs:flex-row sm:flex-row justify-between gap-3 sm:items-center border-b border-[#ded5c5] pb-4 last:border-0"
                    >

                      {/* PRODUCT INFO */}
                      <div className="flex items-center gap-3 sm:gap-4 min-w-0">

                        <img
                          src={item.imageUrl || "/placeholder.png"}
                          alt={item.productName}
                          className="w-14 h-14 sm:w-16 sm:h-16 object-cover rounded-xl border-2 border-[#89652d] bg-[#f0e8d7] flex-shrink-0"
                        />

                        <div className="min-w-0">
                          <p className="font-semibold text-sm sm:text-base break-words text-[#30271d]">
                            {item.productName}
                          </p>

                          <p className="text-xs sm:text-sm text-[#665e52] mt-1">
                            Quantity: {item.quantity}
                          </p>

                          <p className="text-xs sm:text-sm text-[#665e52]">
                            Price: ₹{item.unitPrice}
                          </p>
                        </div>

                      </div>

                      {/* ITEM TOTAL */}
                      <p className="font-bold text-sm sm:text-base text-[#89652d] sm:text-right">
                        ₹{item.totalPrice}
                      </p>

                    </div>

                  ))}

                </div>

                {/* TOTAL */}
                <div className="border-t-2 border-[#ded5c5] pt-4 mt-4 flex justify-between items-center gap-2">

                  <span className="font-semibold text-sm sm:text-base text-[#30271d]">
                    Total Amount
                  </span>

                  <span className="font-extrabold text-lg sm:text-xl text-[#89652d]">
                    ₹{order.totalAmount}
                  </span>

                </div>

                {/* PAYMENT */}
                <div className="mt-3 flex justify-between items-center gap-2 text-sm sm:text-base">

                  <span className="text-[#665e52]">
                    Payment Method
                  </span>

                  <span className="font-semibold text-right text-[#30271d]">
                    {order.paymentMethod}
                  </span>

                </div>

              </div>

            ))}

          </div>

        </main>

      </div>
    </div>
  );
}

export default User;