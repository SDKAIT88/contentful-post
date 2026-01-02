import { GET_POST, GET_POSTS } from "../../../lib/queries"; // Import both queries
import client from "../../../lib/apolloClient";  // Import Apollo client
import { documentToReactComponents } from '@contentful/rich-text-react-renderer'; // Import the function for rendering rich text

// This function is for static generation of paths
export async function generateStaticParams() {
  // Fetch the list of posts
  const { data } = await client.query({
    query: GET_POSTS,  // Use the GET_POSTS query to fetch all posts
  });

  // Ensure the data structure is correct before accessing items
  if (!data || !data.postCollection || !data.postCollection.items) {
    return []; // Return an empty array if data is not available
  }

  // Generate static paths for each post (e.g., /posts/post-1)
  return data.postCollection.items.map(post => ({
    slug: post.slug,  // Use the slug for the dynamic route
  }));
}

export default async function PostPage({ params }) {
  const { slug } = await params;
    
  // Ensure that the `slug` parameter exists and is valid
  if (!slug) {
    return <div>No post found for this slug</div>; // Handling invalid slug case
  }

  // Fetch the data for the individual post using the slug from params
  const { data } = await client.query({
    query: GET_POST,
    variables: { slug }, // Pass the slug as a variable to the query
  });

  // Ensure that the post exists in the response
  if (!data || !data.postCollection || !data.postCollection.items) {
    return <div>Post not found</div>;
  }

  const post = data.postCollection.items[0];

  return (
    <div>
      <h1>{post.title}</h1>
      {/* Render the rich text content */}
      <div>{documentToReactComponents(post.content.json)}</div>
    </div>
  );
}
