// lib/queries.js
import { gql } from "@apollo/client";

// Query to fetch all posts
export const GET_POSTS = gql`
  query {
    postCollection {
      items {
        title
        slug
        publishedDate
      }
    }
  }
`;

// Query to fetch a single post by slug
export const GET_POST = gql`
  query getPost($slug: String!) {
    postCollection(where: { slug: $slug }, limit: 1) {
      items {
        title
        slug
        content {
          json
        }
        seoTitle
        seoDescription
        seoImage {
          url
        }
      }
    }
  }
`;
