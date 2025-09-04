import getAllPosts from "@/lib/getAllPosts";
import Link from "next/link";

const Posts = async () => {
  const posts = await getAllPosts();
//   console.log(posts);
  return (
    <div className=" mt-6">
      <h1>All posts</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id} className="m-5">
            <Link href={`/post/${post.id}`}><span>{post.id}. </span>{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Posts;
