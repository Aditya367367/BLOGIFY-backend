
const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 5,
      maxlength: 150,
    },
    category: {
      type: String,
      enum: ["Career", "Finance", "Travel", "Technology", "Health", "Other"],
      default: "Other",
    },
    author: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60,
    },
    content: {
      type: String,
      required: true,
      minlength: 20,
      maxlength: 20000,
    },
    image: {
      type: String,
      default: "",
      maxlength: 500,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model("Blog", blogSchema);
