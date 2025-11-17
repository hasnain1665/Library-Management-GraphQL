import { gql } from "@apollo/client";

export const ADD_BOOK = gql`
  mutation AddBook($input: BookInput!) {
    addBook(input: $input) {
      id
      name
      genre
      publishedYear
      rating
      author {
        id
        name
      }
    }
  }
`;

export const EDIT_BOOK = gql`
  mutation EditBook($id: ID!, $input: EditBookInput!) {
    editBook(id: $id, input: $input) {
      id
      name
      genre
      publishedYear
      rating
    }
  }
`;

export const DELETE_BOOK = gql`
  mutation DeleteBook($id: ID!) {
    deleteBook(id: $id) {
      id
      name
    }
  }
`;

export const ADD_AUTHOR = gql`
  mutation AddAuthor($input: AuthorInput!) {
    addAuthor(input: $input) {
      id
      name
      bio
      country
    }
  }
`;

export const EDIT_AUTHOR = gql`
  mutation EditAuthor($id: ID!, $input: EditAuthorInput!) {
    editAuthor(id: $id, input: $input) {
      id
      name
      bio
      country
    }
  }
`;

export const DELETE_AUTHOR = gql`
  mutation DeleteAuthor($id: ID!) {
    deleteAuthor(id: $id) {
      id
      name
    }
  }
`;
