export interface Author {
  id: string;
  name: string;
  bio: string;
  country: string;
  books?: Book[];
}

export interface Book {
  id: string;
  name: string;
  genre: string;
  publishedYear: number;
  rating: number;
  author?: Author;
  authorId?: string;
}

export interface BookInput {
  name: string;
  genre: string;
  authorId: string;
  publishedYear: number;
  rating: number;
}

export interface AuthorInput {
  name: string;
  bio: string;
  country: string;
}

export interface GetBooksData {
  books: Book[];
}

export interface GetBookData {
  getBook: Book;
}

export interface GetAuthorsData {
  authors: Author[];
}

export interface GetAuthorData {
  getAuthor: Author;
}

export interface AddBookData {
  addBook: Book;
}

export interface DeleteBookData {
  deleteBook: Book[];
}

export interface EditBookData {
  editBook: Book;
}

export interface AddAuthorData {
  addAuthor: Author;
}

export interface DeleteAuthorData {
  deleteAuthor: Author[];
}

export interface EditAuthorData {
  editAuthor: Author;
}
