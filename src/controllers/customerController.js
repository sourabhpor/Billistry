import CustomerModels from "../models/CustomerModels.js";

const createCustomer = async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const customer = await CustomerModels.create({
      name,
      email,
      phone,
    });
    return res.status(201).json({
      message: "Customer created successfully",
      customer,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server Error" });
  }
};

const getCustomers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    const customers = await CustomerModels.find().skip(skip).limit(limit);
    return res.status(200).json({
      message: "Customers retrieved successfully",
      customers,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server Error" });
  }
};

export default { createCustomer, getCustomers };
