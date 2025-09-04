import { notFound } from "next/navigation";

const BlogPage = ({ params }) => {
  const { id } = params;
  if (id >= "4") {
    notFound();
  }

  return (
    <main className="mt-10">
      <div>
        <h2>The blog id is: {id}</h2>
      </div>
    </main>
  );
};

export default BlogPage;
