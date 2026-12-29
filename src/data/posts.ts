import JSONPosts from "./posts.json";

export interface Post {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  description?: string;
  draft?: boolean;
  readingTime?: number;
  featuredImage?: string;
  featuredImageDesc?: string;
}

export const allPosts: Post[] = (JSONPosts as Post[])
  .slice()
  .sort((a, b) => b.date.localeCompare(a.date));

export const posts: Post[] = allPosts.filter((post) => !post.draft);
