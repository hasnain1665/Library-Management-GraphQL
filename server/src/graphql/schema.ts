export const typeDefs = `#graphql
type Book{
    id:ID!
    name:String!
    genre:String!
    publishedYear: Int!
    rating:Float!
    author:Author!
}

type Author{
    id:ID!
    name:String!
    bio:String!
    country:String!
    books:[Book]
}

type Query{
    books:[Book]
    getBook(id:ID!):Book

    authors:[Author]
    getAuthor(id:ID!):Author
}

input BookInput{
    name:String!
    genre:String!
    authorId: ID!
    publishedYear: Int!
    rating:Float!
}

input AuthorInput{
    name:String!
    bio:String!
    country:String!
}

input EditBookInput{
    name:String
    genre:String
    authorId: ID
    publishedYear: Int
    rating:Float
}

input EditAuthorInput{
    name:String
    bio:String
    country:String
}

type Mutation{
    addBook(input:BookInput!): Book!
    deleteBook(id:ID!):[Book]
    editBook(id:ID!, input:EditBookInput): Book!

    addAuthor(input:AuthorInput!):Author!
    deleteAuthor(id:ID!):[Author]
    editAuthor(id:ID!, input:EditAuthorInput):Author!
}
`;
