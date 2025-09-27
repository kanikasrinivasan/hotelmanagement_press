import mongoose from "mongoose";

const hotelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  roomType: { type: String, required: true },
  ratings: { type: Number, required: true },
  location: { type: String, required: true },
});

const Hotel = mongoose.model("Hotel", hotelSchema);

export default Hotel;
