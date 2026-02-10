const mongoose = require("mongoose");

const bugSchema = new mongoose.Schema(
  {
    title:{
      type: String,
      required: true, 
      minlength: 10,
      maxlength: 50,
    },
    description: {
      type: String,
      required: true,
    },
    stepsToReproduce:{
      type:String,
    },
    severity:{
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"],
      default: "LOW",
    },status: {
        type: String,
        enum: ["OPEN", "FIXED"],
        default: "OPEN",
    }, createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Bug", bugSchema);
