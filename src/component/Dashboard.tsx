import { useState } from "react";
import RevenueChart from "./RevenueChart";
import Chart from "./Chart";
import {
  Menu,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", path: "/Dashboard" },
    { name: "Products", path: "/Index" },
    { name: "Orders", path: "/Order"},
    { name: "Settings", path: "/Settings"},
    { name: "Logout", path: "/Login" },
  ];

  const cards = [
    {
      title: "Total Revenue",
      value: "$32,450",
      growth: "+24.2%",
      period: "VS Apr 1 - Apr 30",
      bg: "bg-[#f3e8cf]",
      positive: true,
    },
    {
      title: "Total Orders",
      value: "11,243",
      growth: "+27.3%",
      period: "VS Apr 1 - Apr 30",
      bg: "bg-[#f9e6e5]",
      positive: true,
    },
    {
      title: "Active Designers",
      value: "187",
      growth: "+13.4%",
      period: "VS Apr 1 - Apr 30",
      bg: "bg-[#eee8dc]",
      positive: true,
    },
    {
      title: "Pending Orders",
      value: "253",
      growth: "-6.7%",
      period: "VS Apr 1 - Apr 30",
      bg: "bg-[#f4e2cf]",
      positive: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8f4e9] text-[#211c16] lg:flex">

      {/* MOBILE HEADER */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#ded3bd] bg-[#faf7ef] px-5 py-4 lg:hidden">

        <Link
          to="/"
          className="text-2xl italic text-[#896a32]"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Cosmetopia
        </Link>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="rounded-full border border-[#a58a59] p-2 transition hover:bg-[#eee4d0]"
        >
          {sidebarOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

      </header>

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#211c16]/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#ded3bd] bg-[#faf7ef] p-6 transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >

        <div className="mb-12 flex items-center justify-between">

          <Link
            to="/"
            className="text-3xl italic text-[#896a32]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Cosmetopia<span className="text-[#211c16]">.</span>
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-full p-2 hover:bg-[#eee4d0] lg:hidden"
          >
            <X size={22} />
          </button>

        </div>

        <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.25em] text-[#9b8763]">
          Main Menu
        </p>

        <nav className="space-y-2">

          {navItems.map((item, index) => {
          

            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl border p-3 text-sm font-semibold transition duration-300 ${
                  index === 0
                    ? "border-[#9a7839] bg-[#8b692e] text-white shadow-sm"
                    : "border-transparent text-[#514638] hover:border-[#ded3bd] hover:bg-[#f1eadb]"
                }`}
              >
             
                {item.name}
              </Link>
            );
          })}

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
      <main
        className="min-w-0 flex-1 p-4 sm:p-6 lg:p-9"
        style={{
          backgroundImage:
            "radial-gradient(#ded5c5 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      >

        {/* PAGE HEADING */}
        <div className="mb-9 flex flex-wrap items-center justify-between gap-5 border-b border-[#d9cdb6] pb-7">

          <div>

            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#94702f]">
              ✦ Welcome back
            </span>

            <h1
              className="mt-3 text-4xl font-normal sm:text-5xl"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Dashboard<span className="text-[#94702f]">.</span>
            </h1>

            <p className="mt-3 text-sm text-[#766c5c]">
              Here's what's happening with your store today.
            </p>

          </div>

          <div className="rounded-full border border-[#a88a53] bg-[#f4ead4] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#765928]">
            ✦ Store Overview
          </div>

        </div>

        {/* STATISTICS CARDS */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {cards.map((card) => (
            <div
              key={card.title}
              className={`flex min-h-[185px] flex-col justify-between rounded-2xl border border-[#dfd2ba] ${card.bg} p-6 shadow-[0_4px_15px_rgba(80,60,30,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-md`}
            >

              <div className="flex items-center justify-between gap-2">

                <p className="text-sm font-semibold text-[#514638]">
                  {card.title}
                </p>

                <span className="text-xl text-[#a17d39]">✦</span>

              </div>

              <h2
                className="mt-4 text-3xl font-normal text-[#292117] sm:text-4xl"
                style={{ fontFamily: "Georgia, serif" }}
              >
                {card.value}
              </h2>

              <div className="mt-4 flex flex-wrap items-center gap-2">

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    card.positive
                      ? "bg-[#e4eadb] text-[#48633c]"
                      : "bg-[#f4dddd] text-[#a34b43]"
                  }`}
                >
                  {card.growth}
                </span>

                <span className="text-[10px] font-semibold tracking-wide text-[#817461]">
                  {card.period}
                </span>

              </div>

            </div>
          ))}

        </div>

        {/* CHART SECTION */}
        <div className="mt-10 grid grid-cols-1 gap-7 2xl:grid-cols-2">

          {/* REVENUE CHART */}
          <div className="min-w-0 overflow-hidden rounded-2xl border border-[#dfd2ba] bg-[#faf7ef] p-5 shadow-[0_4px_15px_rgba(80,60,30,0.05)] sm:p-6">

            <div className="mb-5">

              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#94702f]">
                ✦ Store performance
              </span>

              <h2
                className="mt-3 text-2xl font-normal text-[#292117]"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Total Revenue<span className="text-[#94702f]">.</span>
              </h2>

              <p className="mt-2 text-xs text-[#817461]">
                Track your store's revenue over time.
              </p>

            </div>

            <div className="h-[300px] min-w-0 sm:h-[380px]">
              <RevenueChart />
            </div>

          </div>

          {/* ORDERS CHART */}
          <div className="min-w-0 overflow-hidden rounded-2xl border border-[#dfd2ba] bg-[#faf7ef] p-5 shadow-[0_4px_15px_rgba(80,60,30,0.05)] sm:p-6">

            <div className="flex flex-wrap items-center justify-between gap-3">

              <div>

                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#94702f]">
                  ✦ Order analytics
                </span>

                <h2
                  className="mt-3 text-2xl font-normal text-[#292117]"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Orders by Status<span className="text-[#94702f]">.</span>
                </h2>

              </div>

              <span className="rounded-full border border-[#b69a65] bg-[#f2e8d3] px-4 py-2 text-xs font-bold text-[#765928]">
                Total 11,243
              </span>

            </div>

            <div className="mt-7 grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,260px)_minmax(0,1fr)]">

              <div className="mx-auto h-[250px] w-full max-w-[260px] min-w-0 sm:h-[280px]">
                <Chart />
              </div>

              <ul className="w-full min-w-0 space-y-5">

                {[
                  { name: "Pending", value: "4231", color: "#8b5a2b" },
                  { name: "In Progress", value: "2187", color: "#d8c1a8" },
                  { name: "Shipped", value: "2081", color: "#ffb347" },
                  { name: "Delivered", value: "1524", color: "#0a7d0a" },
                ].map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-3 border-b border-[#e8deca] pb-3"
                  >

                    <span className="flex items-center gap-3 text-sm font-semibold text-[#514638]">

                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ background: item.color }}
                      />

                      {item.name}

                    </span>

                    <span className="text-sm font-bold text-[#292117]">
                      {item.value}
                    </span>

                  </li>
                ))}

              </ul>

            </div>

          </div>

        </div>

        {/* BOTTOM BANNER */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#a98b54] bg-[#8b692e] px-6 py-10 text-center text-[#fffaf0] shadow-[0_5px_15px_rgba(80,60,30,0.10)] sm:py-12">

          <span className="text-4xl text-[#f6dc91]">✦</span>

          <h2
            className="mt-4 text-2xl font-normal sm:text-3xl"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Keep Your Store Growing!
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[#f2e6ce]">
            Manage your products, monitor orders and keep your beauty business shining.
          </p>

        </div>

      </main>
    </div>
  );
}

export default Dashboard;
