import { Author } from "../models/author";
import { Book } from "../models/book";

interface IBookInput {
  name: string;
  genre: string;
  authorId: string;
  publishedYear: number;
  rating: number;
}

interface IEditBookInput {
  name?: string;
  genre?: string;
  authorId?: string;
  publishedYear?: number;
  rating?: number;
}

interface IAuthorInput {
  name: string;
  bio: string;
  country: string;
}

interface IEditAuthorInput {
  name?: string;
  bio?: string;
  country?: string;
}

export const resolvers = {
  Query: {
    books: async () => {
      return await Book.find();
    },
    getBook: async (_: any, { id }: { id: string }) => {
      return await Book.findById(id);
    },
    authors: async () => {
      return await Author.find();
    },
    getAuthor: async (_: any, { id }: { id: string }) => {
      return await Author.findById(id);
    },
  },

  Book: {
    author: async (parent: any) => {
      return await Author.findById(parent.authorId);
    },
  },

  Author: {
    books: async (parent: any) => {
      return await Book.find({ authorId: parent.id });
    },
  },

  Mutation: {
    addBook: async (_: any, { input }: { input: IBookInput }) => {
      const newBook = await Book.create(input);
      return newBook;
    },

    addAuthor: async (_: any, { input }: { input: IAuthorInput }) => {
      const newAuthor = await Author.create(input);
      return newAuthor;
    },

    deleteBook: async (_: any, { id }: { id: string }) => {
      await Book.findByIdAndDelete(id);
      return await Book.find();
    },

    deleteAuthor: async (_: any, { id }: { id: string }) => {
      await Author.findByIdAndDelete(id);
      return await Author.find();
    },

    editBook: async (
      _: any,
      { id, input }: { id: string; input: IEditBookInput }
    ) => {
      const updatedBook = await Book.findByIdAndUpdate(id, input, {
        new: true,
      });
      return updatedBook;
    },

    editAuthor: async (
      _: any,
      { id, input }: { id: string; input: IEditAuthorInput }
    ) => {
      const updatedAuthor = await Author.findByIdAndUpdate(id, input, {
        new: true,
      });
      return updatedAuthor;
    },
  },
};
