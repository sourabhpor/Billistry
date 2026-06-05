import mangoose from "mongoose";

const ProductSchema = new mangoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);
export default mangoose.model("Product", ProductSchema);
