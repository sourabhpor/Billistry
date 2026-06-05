import mangoose from "mongoose";

const CustomerSchema = new mangoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);
export default mangoose.model("Customer", CustomerSchema);
