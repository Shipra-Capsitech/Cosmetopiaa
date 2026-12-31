import { useState } from "react";
import { Menu, X } from "lucide-react";

function Customer() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-pink-50 lg:flex">

      {/* MOBILE HEADER */}
      <header className="sticky top-0 z-30 flex items-center justify-between bg-white px-4 py-3 shadow-md lg:hidden">
        <h1 className="text-2xl font-bold italic text-pink-500">
          Cosmetopia
        </h1>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="rounded-lg p-2 hover:bg-pink-100"
          aria-label="Toggle navigation"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white p-6 shadow-lg transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold italic text-pink-500">
            Cosmetopia
          </h1>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
            aria-label="Close navigation"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="space-y-2">

          <a
            href="/Dashboard"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-lg p-3 hover:bg-pink-100"
          >
            Dashboard
          </a>

          <a
            href="/Index"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-lg p-3 hover:bg-pink-100"
          >
            Products
          </a>

          <a
            href="/Order"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-lg p-3 hover:bg-pink-100"
          >
            Orders
          </a>

          <a
            href="/Customer"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-lg bg-pink-500 p-3 text-white"
          >
            Customers
          </a>

          <a
            href="/Settings"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-lg p-3 hover:bg-pink-100"
          >
            Settings
          </a>

          <a
            href="/Login"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-lg p-3 hover:bg-pink-100"
          >
            Logout
          </a>

        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">

        <div className="mb-6">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Customers
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Manage and view your Cosmetopia customers.
          </p>
        </div>

      </main>
    </div>
  );
}

export default Customer;
