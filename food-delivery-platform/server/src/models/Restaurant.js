import mongoose from "mongoose";
const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true, min: 0 },
  category: { type: String, default: "Main" },
  image: String,
  isAvailable: { type: Boolean, default: true }
});
const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  cuisine: String,
  rating: { type: Number, default: 4.5 },
  deliveryTime: { type: String, default: "25-35 min" },
  deliveryFee: { type: Number, default: 30 },
  image: String,
  menu: [menuItemSchema]
}, { timestamps: true });
export default mongoose.model("Restaurant", restaurantSchema);
