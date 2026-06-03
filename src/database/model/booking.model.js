import mongoose from "mongoose";
const book = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    bookingDate: {
      type: String,
      required: true,
      unique: true,
    },
    status: {
      type: String,
      required: true,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
    },
  },
  {
    timestamps: true,
  },
);

export const bookingModel = mongoose.model("book", book);
