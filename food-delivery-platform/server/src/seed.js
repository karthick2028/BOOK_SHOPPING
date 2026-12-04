import mongoose from "mongoose";
import dotenv from "dotenv";
import Restaurant from "./models/Restaurant.js";
dotenv.config();
const data = [
 { name:"Spice Route", cuisine:"Indian", description:"Comforting Indian favourites and fresh biryani.", rating:4.8, deliveryTime:"25-35 min", deliveryFee:25, image:"https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=900", menu:[
  {name:"Paneer Butter Masala",description:"Paneer in a creamy tomato gravy",price:220,category:"Main"},
  {name:"Chicken Biryani",description:"Aromatic basmati rice with spiced chicken",price:260,category:"Main"},
  {name:"Butter Naan",description:"Soft tandoor-baked naan",price:45,category:"Sides"}]},
 { name:"The Burger Lab", cuisine:"Burgers", description:"Stacked burgers, crispy fries and shakes.", rating:4.6, deliveryTime:"20-30 min", deliveryFee:30, image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900", menu:[
  {name:"Classic Cheese Burger",description:"Grilled patty, cheddar and house sauce",price:190,category:"Burgers"},
  {name:"Crispy Veg Burger",description:"Crunchy vegetable patty with lettuce",price:150,category:"Burgers"},
  {name:"Loaded Fries",description:"Golden fries with cheese sauce",price:110,category:"Sides"}]},
 { name:"Pasta & Co.", cuisine:"Italian", description:"Fresh pasta, pizza and Italian comfort food.", rating:4.7, deliveryTime:"30-40 min", deliveryFee:35, image:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900", menu:[
  {name:"Alfredo Pasta",description:"Creamy white sauce pasta",price:230,category:"Pasta"},
  {name:"Margherita Pizza",description:"Tomato, mozzarella and basil",price:280,category:"Pizza"}]},
 { name:"Wok This Way", cuisine:"Asian", description:"Wok-tossed noodles and flavour-packed bowls.", rating:4.5, deliveryTime:"25-35 min", deliveryFee:25, image:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=900", menu:[
  {name:"Veg Hakka Noodles",description:"Stir-fried noodles with vegetables",price:170,category:"Noodles"},
  {name:"Chilli Paneer",description:"Paneer tossed in a spicy sauce",price:210,category:"Starters"}]}
];
try {
 await mongoose.connect(process.env.MONGO_URI);
 await Restaurant.deleteMany({});
 await Restaurant.insertMany(data.filter(r => !r.image.includes("photo- pasta")));
 console.log("Sample restaurants inserted. Add Pasta & Co. image before inserting if desired.");
} catch(e) { console.error(e); process.exitCode=1; }
finally { await mongoose.disconnect(); }
