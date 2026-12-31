import { useEffect, useState } from "react";
import { Table } from "antd";
import type { TablePaginationConfig } from "antd";
import { SlCalender } from "react-icons/sl";
import { FaSearch } from "react-icons/fa";
import { Menu, X } from "lucide-react";
import API from "../api/axios";

interface OrderType {
  key: string;
  orderId: string;
  customer: string;
  product: string;
  status: string;
  amount: string;
}

const columns = [
  {
    title: "Order ID",
    dataIndex: "orderId",
    key: "orderId",
  },
  {
    title: "Customer",
    dataIndex: "customer",
    key: "customer",
  },
  {
    title: "Product",
    dataIndex: "product",
    key: "product",
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
  },
  {
    title: "Amount",
    dataIndex: "amount",
    key: "amount",
  },
];

function Order() {
  const [orders, setOrders] = useState<OrderType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [selectedStatus, setSelectedStatus] =
    useState<string>("All Orders");

  const [searchQuery, setSearchQuery] = useState("");

  const [paginationState, setPaginationState] = useState({
    current: 1,
    pageSize: 5,
  });

  // GET ALL ORDERS
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        const response = await API.get("/Order", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log("ORDER API RESPONSE:", response.data);

        const formattedData: OrderType[] = response.data.map(
          (order: any, index: number) => {
            const orderId =
              order.id || order._id || "";

            const customer =
              order.address?.fullName ||
              order.Address?.FullName ||
              "Unknown Customer";

            const items =
              order.items || order.Items || [];

            const firstItem = items[0];

            const product =
              firstItem?.productName ||
              firstItem?.ProductName ||
              firstItem?.name ||
              firstItem?.Name ||
              "Cosmetic Item";

            const backendStatus =
              order.orderStatus ||
              order.OrderStatus ||
              "Pending";

            let displayStatus = backendStatus;

            if (
              backendStatus.toLowerCase() === "processing"
            ) {
              displayStatus = "In Progress";
            }

            const rawAmount =
              order.totalAmount ??
              order.TotalAmount ??
              0;

            let amount = "0";

            if (typeof rawAmount === "object" && rawAmount !== null) {
              amount =
                rawAmount.$numberDecimal ||
                rawAmount.value ||
                "0";
            } else {
              amount = String(rawAmount);
            }

            return {
              key: orderId || index.toString(),
              orderId,
              customer,
              product,
              status: displayStatus,
              amount: `₹${amount}`,
            };
          }
        );

        setOrders(formattedData);
      } catch (err: any) {
        console.error("Fetch Orders Error:", err);

        setError(
          err?.response?.data?.message ||
          "Failed to load orders."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // PAGINATION
  const handleTableChange = (
    newPagination: TablePaginationConfig
  ) => {
    setPaginationState({
      current: newPagination.current || 1,
      pageSize: newPagination.pageSize || 5,
    });
  };

  // FILTER + SEARCH
  const filteredOrders = orders.filter((order) => {
    const matchesStatus =
      selectedStatus === "All Orders" ||
      order.status.toLowerCase() ===
        selectedStatus.toLowerCase();

    const query = searchQuery.toLowerCase();

    const matchesSearch =
      order.orderId.toLowerCase().includes(query) ||
      order.customer.toLowerCase().includes(query) ||
      order.product.toLowerCase().includes(query);

    return matchesStatus && matchesSearch;
  });

  // Reset to first page when filters change
  useEffect(() => {
    setPaginationState((prev) => ({
      ...prev,
      current: 1,
    }));
  }, [selectedStatus, searchQuery]);

  // STATUS BUTTONS
  const statuses = [
    "All Orders",
    "In Progress",
    "Pending",
    "Shipped",
    "Delivered",
    "Cancelled",
  ];

  return (
    <div
      className="min-h-screen bg-[#f8f4e9] text-[#211c16] lg:flex"
      style={{
        backgroundImage:
          "radial-gradient(#ded5c5 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >

      {/* MOBILE HEADER */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#ded3bd] bg-[#faf7ef] px-5 py-4 lg:hidden">

        <h1
          className="text-2xl italic text-[#896a32]"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Cosmetopia
        </h1>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="rounded-full border border-[#a58a59] p-2 text-[#765928] transition hover:bg-[#eee4d0]"
          aria-label="Toggle navigation"
        >
          {sidebarOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

      </header>

      {/* SIDEBAR OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#211c16]/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 border-r border-[#ded3bd] bg-[#faf7ef] p-6 transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >

        <div className="mb-12 flex items-center justify-between">

          <h1
            className="text-3xl italic text-[#896a32]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Cosmetopia<span className="text-[#211c16]">.</span>
          </h1>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-full p-2 text-[#765928] hover:bg-[#eee4d0] lg:hidden"
            aria-label="Close navigation"
          >
            <X size={22} />
          </button>

        </div>

        <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.25em] text-[#9b8763]">
          Main Menu
        </p>

        <nav className="space-y-2">

          <a
            href="/Dashboard"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 rounded-xl border border-transparent p-3 text-sm font-semibold text-[#514638] transition hover:border-[#ded3bd] hover:bg-[#f1eadb]"
          >
            Dashboard
          </a>

          <a
            href="/Index"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 rounded-xl border border-transparent p-3 text-sm font-semibold text-[#514638] transition hover:border-[#ded3bd] hover:bg-[#f1eadb]"
          >
            Products
          </a>

          <a
            href="/Order"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 rounded-xl border border-[#9a7839] bg-[#8b692e] p-3 text-sm font-semibold text-white shadow-sm"
          >
            Orders
          </a>

          <a
            href="/Settings"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 rounded-xl border border-transparent p-3 text-sm font-semibold text-[#514638] transition hover:border-[#ded3bd] hover:bg-[#f1eadb]"
          >
            Settings
          </a>

          <a
            href="/Login"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 rounded-xl border border-transparent p-3 text-sm font-semibold text-[#514638] transition hover:border-[#ded3bd] hover:bg-[#f1eadb]"
          >
            Logout
          </a>

        </nav>

        <div className="mt-auto rounded-2xl border border-[#dfd2b8] bg-[#f1e8d5] p-5 text-center">

          <span className="text-3xl">💄</span>

          <h3
            className="mt-3 text-lg text-[#765928]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Stay Beautiful!
          </h3>

          <p className="mt-2 text-xs leading-5 text-[#766a56]">
            Manage your Cosmetopia store with ease.
          </p>

        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-9">

        {/* HEADER */}
        <div className="mb-8 flex flex-col gap-5 border-b border-[#d9cdb6] pb-7 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#94702f]">
              ✦ Store management
            </span>

            <h1
              className="mt-3 text-4xl font-normal text-[#292117] sm:text-5xl"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Orders<span className="text-[#94702f]">.</span>
            </h1>

            <p className="mt-3 text-sm text-[#766c5c]">
              Manage and track cosmetic orders.
            </p>

          </div>

          <div className="flex h-11 w-full items-center gap-3 rounded-full border border-[#b69a65] bg-[#faf7ef] px-4 sm:w-fit">

            <SlCalender className="text-[#94702f] text-base" />

            <span className="whitespace-nowrap text-sm font-semibold text-[#514638]">
              May 1 - May 30
            </span>

          </div>

        </div>

        {/* DESCRIPTION + ERROR */}
        <div className="mb-7">

          <h3
            className="text-xl font-normal text-[#514638]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Your Order Overview
          </h3>

          {error && (
            <p className="mt-3 text-sm font-medium text-red-600">
              {error}
            </p>
          )}

        </div>

        {/* STATUS FILTERS */}
        <div className="mb-7 flex flex-wrap gap-3">

          {statuses.map((status) => {
            const isActive = selectedStatus === status;

            return (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition duration-300 ${
                  isActive
                    ? "border-[#8b692e] bg-[#8b692e] text-white shadow-sm"
                    : "border-[#cbb995] bg-[#faf7ef] text-[#514638] hover:border-[#94702f] hover:bg-[#f1e8d5]"
                }`}
              >
                {status}
              </button>
            );
          })}

        </div>

        {/* SEARCH */}
        <div className="mb-7 flex h-12 w-full max-w-lg items-center gap-3 rounded-full border border-[#cbb995] bg-[#faf7ef] px-5 transition focus-within:border-[#94702f]">

          <FaSearch
            className="shrink-0 text-[#94702f]"
            size={15}
          />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by order ID, customer, or product"
            className="w-full min-w-0 bg-transparent text-sm text-[#30271c] outline-none placeholder:text-[#a69a84]"
          />

        </div>

        {/* TABLE */}
        <div className="overflow-hidden rounded-2xl border border-[#dfd2ba] bg-[#faf7ef] p-3 shadow-[0_4px_15px_rgba(80,60,30,0.05)] sm:p-6">

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

            <div>

              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94702f]">
                ✦ Order management
              </span>

              <h2
                className="mt-2 text-2xl font-normal text-[#292117]"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Order Details
              </h2>

            </div>

            <span className="rounded-full border border-[#b69a65] bg-[#f2e8d3] px-4 py-2 text-xs font-bold text-[#765928]">
              Total: {filteredOrders.length}
            </span>

          </div>

          <div className="w-full overflow-x-auto">

            <Table
              columns={columns}
              dataSource={filteredOrders}
              loading={loading}
              bordered
              rowKey="key"
              scroll={{ x: 650 }}
              pagination={{
                current: paginationState.current,
                pageSize: paginationState.pageSize,
                showSizeChanger: true,
                responsive: true,
                showTotal: (total, range) =>
                  `${range[0]}-${range[1]} of ${total} items`,
                total: filteredOrders.length,
              }}
              onChange={handleTableChange}
              className="
                [&_.ant-table]:!bg-[#faf7ef]
                [&_.ant-table-container]:!border-[#dfd2ba]
                [&_.ant-table-thead>tr>th]:!bg-[#eee4d0]
                [&_.ant-table-thead>tr>th]:!text-[#765928]
                [&_.ant-table-thead>tr>th]:!font-bold
                [&_.ant-table-thead>tr>th]:!text-xs
                [&_.ant-table-thead>tr>th]:!uppercase
                [&_.ant-table-thead>tr>th]:!tracking-wider
                [&_.ant-table-tbody>tr>td]:!bg-[#faf7ef]
                [&_.ant-table-tbody>tr>td]:!text-[#514638]
                [&_.ant-table-tbody>tr>td]:!text-sm
                [&_.ant-table-tbody>tr:hover>td]:!bg-[#f1e8d5]
                [&_.ant-table-cell]:!border-[#e5dac5]
                [&_.ant-table-cell]:!py-4
                [&_.ant-pagination-item-active]:!border-[#94702f]
                [&_.ant-pagination-item-active_a]:!text-[#94702f]
                [&_.ant-pagination-item:hover]:!border-[#b69a65]
                [&_.ant-pagination-item:hover_a]:!text-[#94702f]
                [&_.ant-select-selector]:!border-[#cbb995]
                [&_.ant-select-selector]:!bg-[#faf7ef]
                [&_.ant-pagination-total-text]:!text-[#766c5c]
              "
            />

          </div>

        </div>

        {/* BOTTOM BANNER */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#a98b54] bg-[#8b692e] px-6 py-10 text-center text-[#fffaf0] shadow-[0_5px_15px_rgba(80,60,30,0.10)] sm:py-12">

          <span className="text-4xl text-[#f6dc91]">✦</span>

          <h2
            className="mt-4 text-2xl font-normal sm:text-3xl"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Every Order Matters!
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[#f2e6ce]">
            Keep your customers happy and your beauty business growing with every order.
          </p>

        </div>

      </main>
    </div>
  );
}

export default Order;
