
const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Resource title is required"],
      trim: true
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "Rights",
        "Scheme",
        "Helpline",
        "Organization"
      ]
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      minlength: [20, "Description must contain at least 20 characters"],
      trim: true
    },

    contactNumber: {
      type: String,
      default: ""
    },

    websiteLink: {
      type: String,
      default: "",
      validate: {
        validator: function(value) {
          if (!value) return true;

          try {
            const url = new URL(value);
            return ["http:", "https:"].includes(url.protocol);
          } catch {
            return false;
          }
        },
        message: "Please enter a valid website URL"
      }
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Resource", resourceSchema);
