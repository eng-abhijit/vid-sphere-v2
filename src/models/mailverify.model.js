import mongoose from "mongoose";

const mailverifySchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },
    otp: {
      type: Number,
    },
    otpExpiresAt: Date,
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export const mailVerify = mongoose.model("Mainverify", mailverifySchema);
