import mangoose from "mongoose";

const InvoiceSchema = new mangoose.Schema(
  {
    customerId: {
      type: mangoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },
    items: {
      type: String,
      required: true,
    },
    totalAmount: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);
export default mangoose.model("Invoice", InvoiceSchema);
