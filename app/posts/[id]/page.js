import getPost from "@/lib/getPost";
export default function async PostPage ({ params }) {
  const { id } = await params;
  const post = await getPost(id);
  console.log(id);
  return (
    <div className=" mt-6">
      <h1>title : {post.title}</h1>
      <p>description: {post.body}</p>
    </div>
  );
};

export default PostPage;
