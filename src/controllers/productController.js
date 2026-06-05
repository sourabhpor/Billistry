import Product from "../models/ProductModels.js";

const createProduct = async (req, res) => {
  try {
    const { name, quantity, price } = req.body;
    const product = await Product.create({
      name,
      quantity,
      price,
    });
    return res.status(201).json({
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server Error" });
  }
};

const getProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const products = await Product.find().skip(skip).limit(limit);
    return res.status(200).json({
      message: "Products retrieved successfully",
      products,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server Error" });
  }
};

export default { createProduct, getProducts };
