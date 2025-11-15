import mongoose, { Schema, model, models } from "mongoose";

const AccountSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    provider: { type: String, required: true },
    providerAccountId: { type: String, required: true },
  },
  { timestamps: true }
);

// Ensure each provider account is unique
AccountSchema.index({ provider: 1, providerAccountId: 1 }, { unique: true });

const Account = models.Account || model("Account", AccountSchema);
export default Account;
