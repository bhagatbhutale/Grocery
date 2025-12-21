import mongoose from "mongoose";
import Product from "./Product.js";
import User from "./User.js"

const orderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, require: true, ref: "user" },
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, require: true, ref: "product" },
        quantity: { type: Number, required: true },
      },
    ],
    amount: { type: Number, require: true },
    address: { type: String, required: true, ref: "address" },
    status: { type: String, default: "Order Placed" },
    paymentType: { type: String, required: true },
    isPaid: { type: Boolean, required: true, default: false },
  },
  { timestamps: true }
);

const Order = mongoose.models.order || mongoose.model("order", orderSchema);

export default Order;
