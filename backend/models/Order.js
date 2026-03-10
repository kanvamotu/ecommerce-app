const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
{
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  items: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"
      },
      quantity: Number,
      price: Number
    }
  ],

  shippingAddress: {
    address: String,
    city: String,
    postalCode: String,
    country: String
  },

  paymentMethod: {
    type: String,
    default: "COD"
  },

  paymentResult: {
    id: String,
    status: String,
    update_time: String
  },

  totalPrice: {
    type: Number,
    required: true
  },

  status: {
    type: String,
    default: "pending"
  }

},
{ timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);