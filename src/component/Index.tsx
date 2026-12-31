import { useState } from "react";
import { Button, Drawer, Form, Input, InputNumber, Space } from "antd";
import { SlCalender } from "react-icons/sl";
import { FaSearch } from "react-icons/fa";
import { FiEdit } from "react-icons/fi";
import { Menu, X } from "lucide-react";

import products from "../Json/db.json";
import type { Product } from "../types/Product";

function Index() {
  const [open, setOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [productList, setProductList] = useState<Product[]>(products);
  const [searchQuery, setSearchQuery] = useState("");
  const [form] = Form.useForm();

  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Open Add Product Drawer
  const showAddDrawer = () => {
    setEditingProduct(null);
    form.resetFields();
    setOpen(true);
  };

  // Open Edit Product Drawer
  const showEditDrawer = (product: Product) => {
    setEditingProduct(product);

    form.setFieldsValue({
      name: product.name,
      category: product.category,
      price: product.price,
      left: product.left,
      image: product.image,
    });

    setOpen(true);
  };

  // Close Drawer
  const onClose = () => {
    setOpen(false);
    setEditingProduct(null);
    form.resetFields();
  };

  // Add / Update Product
  const handleFormSubmit = () => {
    form
      .validateFields()
      .then((values) => {
        if (editingProduct) {
          setProductList((prev) =>
            prev.map((item) =>
              item.id === editingProduct.id
                ? {
                    ...item,
                    ...values,
                    stock: values.left,
                  }
                : item,
            ),
          );
        } else {
          const newProduct: Product = {
            id: Date.now(),
            name: values.name,
            category: values.category,
            price: values.price,
            left: values.left ?? 0,
            stock: values.left ?? 0,
            image: values.image || "https://placehold.co/400x400?text=Product",
          };

          setProductList((prev) => [newProduct, ...prev]);
        }

        onClose();
      })
      .catch((errorInfo) => {
        console.log("Validation Failed:", errorInfo);
      });
  };

  // Search Products
  const filteredProducts = productList.filter((product) =>
    `${product.name} ${product.category}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase()),
  );

  return (
    <div
      className="min-h-screen bg-[#f8f4e9] text-[#211c16] lg:flex"
      style={{
        backgroundImage: "radial-gradient(#ded5c5 1px, transparent 1px)",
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
            className="rounded-full p-2 text-[#765928] hover:bg-[#eee4d0] lg:hidden"
            onClick={() => setSidebarOpen(false)}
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
            className="block rounded-xl border border-transparent p-3 text-sm font-semibold text-[#514638] transition hover:border-[#ded3bd] hover:bg-[#f1eadb]"
          >
            Dashboard
          </a>

          <a
            href="/Index"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-xl border border-[#9a7839] bg-[#8b692e] p-3 text-sm font-semibold text-white shadow-sm"
          >
            Products
          </a>

          <a
            href="/Order"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-xl border border-transparent p-3 text-sm font-semibold text-[#514638] transition hover:border-[#ded3bd] hover:bg-[#f1eadb]"
          >
            Orders
          </a>

          <a
            href="/Settings"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-xl border border-transparent p-3 text-sm font-semibold text-[#514638] transition hover:border-[#ded3bd] hover:bg-[#f1eadb]"
          >
            Settings
          </a>

          <a
            href="/Login"
            onClick={() => setSidebarOpen(false)}
            className="block rounded-xl border border-transparent p-3 text-sm font-semibold text-[#514638] transition hover:border-[#ded3bd] hover:bg-[#f1eadb]"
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
        <div className="mb-8 flex flex-col gap-5 border-b border-[#d9cdb6] pb-7 xl:flex-row xl:items-center xl:justify-between">

          <div>

            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#94702f]">
              ✦ Store management
            </span>

            <h1
              className="mt-3 text-4xl font-normal text-[#292117] sm:text-5xl"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Products<span className="text-[#94702f]">.</span>
            </h1>

            <p className="mt-3 text-sm text-[#766c5c]">
              Manage your beauty collection and inventory.
            </p>

          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

            <div className="flex h-11 w-full items-center gap-3 rounded-full border border-[#b69a65] bg-[#faf7ef] px-4 sm:w-fit">

              <SlCalender className="text-[#94702f]" />

              <span className="whitespace-nowrap text-sm font-semibold text-[#514638]">
                May 1 - May 30
              </span>

            </div>

            <Button
              type="primary"
              size="large"
              className="!h-11 !rounded-full !border !border-[#8b692e] !bg-[#8b692e] !px-6 !font-semibold !text-white !shadow-sm hover:!bg-[#765928]"
              onClick={showAddDrawer}
            >
              + Add Product
            </Button>

          </div>

        </div>

        {/* SEARCH */}
        <div className="mb-8 flex h-12 w-full max-w-lg items-center gap-3 rounded-full border border-[#cbb995] bg-[#faf7ef] px-5 transition focus-within:border-[#94702f]">

          <FaSearch className="shrink-0 text-[#94702f]" size={15} />

          <input
            type="text"
            placeholder="Search product name or category"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-[#30271c] outline-none placeholder:text-[#a69a84]"
          />

        </div>

        {/* SECTION HEADING */}
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">

          <div>

            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#94702f]">
              ✦ Your collection
            </span>

            <h3
              className="mt-2 text-2xl font-normal text-[#292117] sm:text-3xl"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Beauty Products
            </h3>

          </div>

          <span className="rounded-full border border-[#b69a65] bg-[#f2e8d3] px-4 py-2 text-xs font-bold text-[#765928]">
            Total Products: {filteredProducts.length}
          </span>

        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">

          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group relative overflow-hidden rounded-2xl border border-[#dfd2ba] bg-[#faf7ef] shadow-[0_4px_15px_rgba(80,60,30,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_22px_rgba(80,60,30,0.10)]"
              >

                {/* EDIT BUTTON */}
                <button
                  onClick={() => showEditDrawer(product)}
                  className="absolute right-3 top-3 z-10 rounded-full border border-[#b69a65] bg-[#faf7ef] p-2.5 text-[#765928] shadow-sm transition hover:bg-[#eee4d0]"
                  title="Edit Product"
                >
                  <FiEdit size={16} />
                </button>

                {/* PRODUCT IMAGE */}
                <div className="flex aspect-square items-center justify-center overflow-hidden bg-[#f1e8d5] p-5">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                  />

                </div>

                {/* PRODUCT INFORMATION */}
                <div className="p-5">

                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94702f]">
                    {product.category}
                  </p>

                  <h3 className="mt-2 line-clamp-2 min-h-[48px] text-lg font-semibold text-[#30271c]">
                    {product.name}
                  </h3>

                  <div className="mt-4 flex items-center justify-between border-t border-[#e5dac5] pt-4">

                    <p
                      className="text-xl font-semibold text-[#765928]"
                      style={{ fontFamily: "Georgia, serif" }}
                    >
                      ₹{product.price}
                    </p>

                    <span className="rounded-full border border-[#dfd2ba] bg-[#f1e8d5] px-3 py-1.5 text-xs font-semibold text-[#766a56]">
                      Left: {product.left}
                    </span>

                  </div>

                </div>

              </div>
            ))
          ) : (

            <div className="col-span-full rounded-2xl border border-[#dfd2ba] bg-[#faf7ef] py-14 text-center shadow-sm">

              <span className="text-4xl">💄</span>

              <h3
                className="mt-4 text-xl text-[#765928]"
                style={{ fontFamily: "Georgia, serif" }}
              >
                No Products Found
              </h3>

              <p className="mt-2 text-sm text-[#817461]">
                Try searching with another product name or category.
              </p>

            </div>

          )}

        </div>

      </main>

      {/* ADD / EDIT PRODUCT DRAWER */}
      <Drawer
        title={
          <span
            className="text-xl font-normal text-[#765928]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            {editingProduct
              ? "Modify Product Details"
              : "Create New Product Profile"}
          </span>
        }
        placement="right"
        width="min(450px, 100vw)"
        onClose={onClose}
        open={open}
        styles={{
          header: {
            background: "#faf7ef",
            borderBottom: "1px solid #dfd2ba",
            padding: "20px",
          },
          body: {
            background: "#f8f4e9",
            padding: "24px",
          },
          footer: {
            background: "#faf7ef",
            borderTop: "1px solid #dfd2ba",
          },
        }}
        extra={
          <Space>

            <Button
              onClick={onClose}
              className="!rounded-full !border-[#cbb995] !text-[#765928] hover:!border-[#94702f]"
            >
              Cancel
            </Button>

            <Button
              type="primary"
              onClick={handleFormSubmit}
              className="!rounded-full !border-none !bg-[#8b692e] !font-semibold hover:!bg-[#765928]"
            >
              {editingProduct ? "Save Changes" : "Submit"}
            </Button>

          </Space>
        }
      >

        <Form
          form={form}
          layout="vertical"
          name="productForm"
        >

          <Form.Item
            name="name"
            label="Product Name"
            rules={[
              {
                required: true,
                message: "Please input the product name!",
              },
            ]}
          >
            <Input
              placeholder="e.g. Matte Lipstick Velvet"
              className="!rounded-lg !border-[#cbb995] !bg-[#faf7ef] hover:!border-[#94702f]"
            />
          </Form.Item>

          <Form.Item
            name="category"
            label="Category"
            rules={[
              {
                required: true,
                message: "Please input the product category!",
              },
            ]}
          >
            <Input
              placeholder="e.g. Lips, Skincare, Eyes"
              className="!rounded-lg !border-[#cbb995] !bg-[#faf7ef] hover:!border-[#94702f]"
            />
          </Form.Item>

          <Form.Item
            name="price"
            label="Price (₹)"
            rules={[
              {
                required: true,
                message: "Please input the listing price!",
              },
            ]}
          >
            <InputNumber
              className="!w-full !rounded-lg !border-[#cbb995] !bg-[#faf7ef]"
              min={0}
              placeholder="599"
            />
          </Form.Item>

          <Form.Item
            name="left"
            label="Available Stock Count (Left)"
            rules={[
              {
                required: true,
                message: "Please input the stock quantity!",
              },
            ]}
          >
            <InputNumber
              className="!w-full !rounded-lg !border-[#cbb995] !bg-[#faf7ef]"
              min={0}
              placeholder="50"
            />
          </Form.Item>

          <Form.Item
            name="image"
            label="Product Image Resource URL"
          >
            <Input
              placeholder="https://example.com/image.jpg"
              className="!rounded-lg !border-[#cbb995] !bg-[#faf7ef] hover:!border-[#94702f]"
            />
          </Form.Item>

        </Form>

      </Drawer>

    </div>
  );
}

export default Index;
