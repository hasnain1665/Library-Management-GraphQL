import mongoose, { Document, Schema } from "mongoose";

interface IBook extends Document {
  name: string;
  genre: string;
  authorId: mongoose.Types.ObjectId;
  publishedYear: number;
  rating: number;
}

const bookSchema = new Schema<IBook>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    genre: {
      type: String,
      required: true,
    },
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Author",
      required: true,
    },
    publishedYear: {
      type: Number,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

export const Book = mongoose.model("Book", bookSchema);
