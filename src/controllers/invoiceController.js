import Invoice from "../models/invoiceModel.js";
import CustomerModels from "../models/CustomerModels.js";

const createInvoice = async (req, res) => {
  try {
    const { customerId, items, totalAmount } = req.body;
    if (!customerId) {
      return res.status(400).json({ message: "Customer ID is required" });
    }
    const customer = await CustomerModels.findById(customerId);
    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }
    const invoice = await Invoice.create({
      customerId,
      items,
      totalAmount,
    });
    return res.status(201).json({
      message: "Invoice created successfully",
      invoice,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server Error" });
  }
};

export default { createInvoice };
