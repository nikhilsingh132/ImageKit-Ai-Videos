import mongoose, { Schema, model, models } from "mongoose";
import bcrypt from "bcryptjs";

export interface UserInterface {
  email: string;
  password: string;
  _id?: mongoose.Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

const userSchema = new Schema<UserInterface>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    // In Mongoose, the timestamps: true option is used to automatically add
    // and manage createdAt and updatedAt fields on your documents.
  }
);

// In Mongoose, pre and post are middleware (hooks) that let you run logic before
// or after certain operations on a document or model.
// They are commonly used for things like password hashing, logging,
// validation, side effects, and cleanup.

userSchema.pre("save", async function (next) {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next();
});

const User = models?.User || model<UserInterface>("User", userSchema);

export default User;
