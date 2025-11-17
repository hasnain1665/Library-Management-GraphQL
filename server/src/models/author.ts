import mongoose, { Document, Schema } from "mongoose";

interface IAuthor extends Document {
  name: string;
  bio: string;
  country: string;
}

const authorSchema = new Schema<IAuthor>(
  {
    name: {
      type: String,
      required: true,
    },
    bio: {
      type: String,
      required: true,
    },
    country: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export const Author = mongoose.model("Author", authorSchema);
