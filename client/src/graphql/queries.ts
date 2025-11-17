import { gql } from "@apollo/client";

export const GET_BOOKS = gql`
  query GetBooks {
    books {
      id
      name
      genre
      publishedYear
      rating
      author {
        id
        name
        country
      }
    }
  }
`;

export const GET_BOOK = gql`
  query GetBook($id: ID!) {
    getBook(id: $id) {
      id
      name
      genre
      publishedYear
      rating
      author {
        id
        name
        bio
        country
      }
    }
  }
`;

export const GET_AUTHORS = gql`
  query GetAuthors {
    authors {
      id
      name
      bio
      country
    }
  }
`;

export const GET_AUTHOR = gql`
  query GetAuthor($id: ID!) {
    getAuthor(id: $id) {
      id
      name
      bio
      country
      books {
        id
        name
        genre
        publishedYear
        rating
      }
    }
  }
`;
