import React, { useState } from "react";
import { GET_BOOKS, GET_AUTHORS } from "../graphql/queries";
import { ADD_BOOK, DELETE_BOOK, EDIT_BOOK } from "../graphql/mutations";
import { useMutation, useQuery } from "@apollo/client/react";
import type {
  Author,
  Book,
  BookInput,
  GetAuthorsData,
  GetBooksData,
} from "../types";

const Books: React.FC = () => {
  const { loading, error, data, refetch } = useQuery<GetBooksData>(GET_BOOKS);
  const { data: authorsData } = useQuery<GetAuthorsData>(GET_AUTHORS);
  const [addBook] = useMutation(ADD_BOOK);
  const [deleteBook] = useMutation(DELETE_BOOK);
  const [editBook] = useMutation(EDIT_BOOK);

  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [formData, setFormData] = useState<BookInput>({
    name: "",
    genre: "",
    authorId: "",
    publishedYear: new Date().getFullYear(),
    rating: 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingBook) {
        await editBook({
          variables: {
            id: editingBook.id,
            input: formData,
          },
        });
      } else {
        await addBook({
          variables: { input: formData },
        });
      }
      refetch();
      resetForm();
    } catch (err) {
      console.error("Error saving book:", err);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try {
        await deleteBook({ variables: { id } });
        refetch();
      } catch (err) {
        console.error("Error deleting book:", err);
      }
    }
  };

  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setFormData({
      name: book.name,
      genre: book.genre,
      authorId: book.author?.id || "",
      publishedYear: book.publishedYear,
      rating: book.rating,
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      genre: "",
      authorId: "",
      publishedYear: new Date().getFullYear(),
      rating: 0,
    });
    setEditingBook(null);
    setShowForm(false);
  };

  if (loading) return <div className="text-center py-8">Loading books...</div>;
  if (error)
    return (
      <div className="text-red-600 text-center py-8">
        Error: {error.message}
      </div>
    );

  const books: Book[] = data?.books || [];
  const authors: Author[] = authorsData?.authors || [];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Books</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          {showForm ? "Cancel" : "Add Book"}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-semibold mb-4">
            {editingBook ? "Edit Book" : "Add New Book"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Book Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Genre
              </label>
              <input
                type="text"
                value={formData.genre}
                onChange={(e) =>
                  setFormData({ ...formData, genre: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Author
              </label>
              <select
                value={formData.authorId}
                onChange={(e) =>
                  setFormData({ ...formData, authorId: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select an author</option>
                {authors.map((author) => (
                  <option key={author.id} value={author.id}>
                    {author.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Published Year
                </label>
                <input
                  type="number"
                  value={formData.publishedYear}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      publishedYear: parseInt(e.target.value),
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Rating (0-5)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="5"
                  value={formData.rating}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      rating: parseFloat(e.target.value),
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                {editingBook ? "Update Book" : "Add Book"}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {books.map((book) => (
          <div key={book.id} className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {book.name}
            </h3>
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium">Genre:</span> {book.genre}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium">Author:</span> {book.author?.name}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium">Year:</span> {book.publishedYear}
            </p>
            <p className="text-sm text-gray-600 mb-3">
              <span className="font-medium">Rating:</span> {book.rating}/5
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(book)}
                className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(book.id)}
                className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {books.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No books found. Add your first book!
        </div>
      )}
    </div>
  );
};

export default Books;
