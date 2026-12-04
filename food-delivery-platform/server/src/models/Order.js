import mongoose from "mongoose";
const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [{
    restaurantId: String,
    restaurantName: String,
    itemId: String,
    name: String,
    price: Number,
    quantity: Number
  }],
  deliveryAddress: { type: String, required: true },
  subtotal: Number,
  deliveryFee: Number,
  total: Number,
  status: { type: String, enum: ["Placed", "Preparing", "Out for delivery", "Delivered", "Cancelled"], default: "Placed" }
}, { timestamps: true });
export default mongoose.model("Order", orderSchema);
