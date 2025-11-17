import React from "react";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  return (
    <div className="text-center py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Library Management
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Manage your books and authors
      </p>
      <div className="flex justify-center gap-4">
        <Link
          to="/books"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          View Books
        </Link>
        <Link
          to="/authors"
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          View Authors
        </Link>
      </div>
    </div>
  );
};

export default Home;
