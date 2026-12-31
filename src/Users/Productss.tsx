
import { useEffect, useState } from "react";

import {
  Table,
  Button,
  Drawer,
  Form,
  Input,
  InputNumber,
  Popconfirm,
  message,
} from "antd";

import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";

import API from "../api/axios";

// PRODUCT TYPE
interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
}

function AdminProducts() {

  // STATES
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [editingProduct, setEditingProduct] =
    useState<Product | null>(null);

  const [form] = Form.useForm();

  // GET PRODUCTS
  const getProducts = async () => {
    try {
      setLoading(true);

      const response = await API.get("/Product");

      setProducts(response.data);

    } catch (error) {
      console.log(error);
      message.error("Products load nahi ho rahe");

    } finally {
      setLoading(false);
    }
  };

  // PAGE LOAD
  useEffect(() => {
    getProducts();
  }, []);

  // ADD PRODUCT
  const addProduct = () => {
    setEditingProduct(null);
    form.resetFields();
    setDrawerOpen(true);
  };

  // EDIT PRODUCT
  const editProduct = (product: Product) => {
    setEditingProduct(product);

    form.setFieldsValue({
      name: product.name,
      price: product.price,
      description: product.description,
    });

    setDrawerOpen(true);
  };

  // ADD / UPDATE PRODUCT
  const saveProduct = async (values: Product) => {
    try {

      if (editingProduct) {

        await API.put(
          `/Product/${editingProduct.id}`,
          values
        );

        message.success("Product updated successfully");

      } else {

        await API.post(
          "/Product",
          values
        );

        message.success("Product added successfully");
      }

      setDrawerOpen(false);
      form.resetFields();

      await getProducts();

    } catch (error) {
      console.log(error);
      message.error("Something went wrong");
    }
  };

  // DELETE PRODUCT
  const deleteProduct = async (id: string) => {
    try {

      await API.delete(`/Product/${id}`);

      message.success("Product deleted successfully");

      await getProducts();

    } catch (error) {
      console.log(error);
      message.error("Product delete nahi hua");
    }
  };

  // TABLE COLUMNS
  const columns = [

    {
      title: "Product Name",
      dataIndex: "name",
      key: "name",
      width: 180,
    },

    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      width: 110,

      render: (price: number) => (
        <span className="font-semibold text-pink-600">
          ₹{price}
        </span>
      ),
    },

    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      width: 250,
    },

    {
      title: "Action",
      key: "action",
      width: 190,

      render: (_: unknown, product: Product) => (

        <div className="flex flex-wrap gap-2">

          {/* EDIT */}
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() => editProduct(product)}
          >
            Edit
          </Button>

          {/* DELETE */}
          <Popconfirm
            title="Delete Product?"
            description="Are you sure you want to delete this product?"
            onConfirm={() => deleteProduct(product.id)}
            okText="Yes"
            cancelText="No"
          >

            <Button
              danger
              icon={<DeleteOutlined />}
            >
              Delete
            </Button>

          </Popconfirm>

        </div>
      ),
    },
  ];

  // UI
  return (

    <div className="min-h-screen w-full bg-pink-50 p-3 sm:p-5 md:p-6">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">

        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
            Product Dashboard
          </h1>

          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Manage your Cosmetopia products
          </p>
        </div>

        {/* ADD PRODUCT BUTTON */}
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={addProduct}
          className="w-full sm:w-auto"
          size="large"
        >
          Add Product
        </Button>

      </div>

      {/* TABLE CONTAINER */}
      <div className="bg-white rounded-xl shadow-sm p-3 sm:p-4 md:p-5 w-full min-w-0">

        <div className="mb-4">
          <h2 className="text-base sm:text-lg font-semibold text-gray-800">
            All Products
          </h2>

          <p className="text-xs text-gray-500 mt-1">
            Total Products: {products.length}
          </p>
        </div>

        {/* RESPONSIVE TABLE */}
        <Table
          dataSource={products}
          columns={columns}
          rowKey="id"
          loading={loading}
          scroll={{ x: 730 }}
          pagination={{
            pageSize: 10,
            responsive: true,
            showSizeChanger: false,
          }}
          size="middle"
        />

      </div>

      {/* RESPONSIVE DRAWER */}
      <Drawer
        title={
          editingProduct
            ? "Edit Product"
            : "Add Product"
        }

        width="100%"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}

        styles={{
          wrapper: {
            maxWidth: 450,
          },
          body: {
            padding: "20px",
          },
        }}

        extra={
          <Button
            type="primary"
            onClick={() => form.submit()}
          >
            Save
          </Button>
        }
      >

        <Form
          form={form}
          layout="vertical"
          onFinish={saveProduct}
        >

          {/* PRODUCT NAME */}
          <Form.Item
            name="name"
            label="Product Name"
            rules={[
              {
                required: true,
                message: "Please enter product name",
              },
            ]}
          >
            <Input
              size="large"
              placeholder="Enter product name"
            />
          </Form.Item>

          {/* PRICE */}
          <Form.Item
            name="price"
            label="Price"
            rules={[
              {
                required: true,
                message: "Please enter price",
              },
            ]}
          >
            <InputNumber
              className="w-full"
              size="large"
              min={0}
              placeholder="Enter price"
            />
          </Form.Item>

          {/* DESCRIPTION */}
          <Form.Item
            name="description"
            label="Description"
          >
            <Input.TextArea
              rows={4}
              placeholder="Enter description"
              showCount
              maxLength={500}
            />
          </Form.Item>

        </Form>

      </Drawer>

    </div>
  );
}

export default AdminProducts;
