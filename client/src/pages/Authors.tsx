import React, { useState } from "react";
import { GET_AUTHORS } from "../graphql/queries";
import { ADD_AUTHOR, DELETE_AUTHOR, EDIT_AUTHOR } from "../graphql/mutations";
import { useMutation, useQuery } from "@apollo/client/react";
import type { Author, AuthorInput, GetAuthorsData } from "../types";

const Authors: React.FC = () => {
  const { loading, error, data, refetch } =
    useQuery<GetAuthorsData>(GET_AUTHORS);
  const [addAuthor] = useMutation(ADD_AUTHOR);
  const [deleteAuthor] = useMutation(DELETE_AUTHOR);
  const [editAuthor] = useMutation(EDIT_AUTHOR);

  const [showForm, setShowForm] = useState(false);
  const [editingAuthor, setEditingAuthor] = useState<Author | null>(null);
  const [formData, setFormData] = useState<AuthorInput>({
    name: "",
    bio: "",
    country: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingAuthor) {
        await editAuthor({
          variables: {
            id: editingAuthor.id,
            input: formData,
          },
        });
      } else {
        await addAuthor({
          variables: { input: formData },
        });
      }
      refetch();
      resetForm();
    } catch (err) {
      console.error("Error saving author:", err);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this author?")) {
      try {
        await deleteAuthor({ variables: { id } });
        refetch();
      } catch (err) {
        console.error("Error deleting author:", err);
      }
    }
  };

  const handleEdit = (author: Author) => {
    setEditingAuthor(author);
    setFormData({
      name: author.name,
      bio: author.bio,
      country: author.country,
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      bio: "",
      country: "",
    });
    setEditingAuthor(null);
    setShowForm(false);
  };

  if (loading)
    return <div className="text-center py-8">Loading authors...</div>;
  if (error)
    return (
      <div className="text-red-600 text-center py-8">
        Error: {error.message}
      </div>
    );

  const authors: Author[] = data?.authors || [];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Authors</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          {showForm ? "Cancel" : "Add Author"}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-semibold mb-4">
            {editingAuthor ? "Edit Author" : "Add New Author"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Author Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none 
                focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Bio
              </label>
              <textarea
                value={formData.bio}
                onChange={(e) =>
                  setFormData({ ...formData, bio: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none 
                focus:ring-2 focus:ring-green-500"
                rows={3}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Country
              </label>
              <input
                type="text"
                value={formData.country}
                onChange={(e) =>
                  setFormData({ ...formData, country: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none 
                focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                {editingAuthor ? "Update Author" : "Add Author"}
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
        {authors.map((author) => (
          <div key={author.id} className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {author.name}
            </h3>
            <p className="text-sm text-gray-600 mb-2">{author.bio}</p>
            <p className="text-sm text-gray-600 mb-3">
              <span className="font-medium">Country:</span> {author.country}
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(author)}
                className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(author.id)}
                className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {authors.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No authors found. Add your first author!
        </div>
      )}
    </div>
  );
};

export default Authors;
