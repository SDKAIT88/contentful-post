export const revalidate = 60;

import client from '@/lib/apolloClient';
import { GET_POSTS } from '@/lib/queries';
import Link from 'next/link';

export default async function PostsPage() {
  const { data } = await client.query({ 
    query: GET_POSTS,
    // fetchPolicy: 'no-cache', 
  });

  return (
    <div>
      <h1>Blog</h1>
      <ul>
        {data.postCollection.items.map(post => (
          <li key={post.slug}>
            <Link href={`/posts/${post.slug}`}>
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
