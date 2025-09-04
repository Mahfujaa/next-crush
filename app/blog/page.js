import Link from "next/link";

const Blog = () => {
  const blogs = [
    { id: 1, title: "Blog 1", description: "Blog 1 descripton" },
    { id: 2, title: "Blog 2", description: "Blog 2 descripton" },
    { id: 3, title: "Blog 3", description: "Blog 3 descripton" },
  ];

  return (
    <main className="mt-10">
      <div>
        <h2 className="text-2xl mb-6">Blogs</h2>
        <ul>
          {blogs.map((blog) => (
            <li key={blog.id}>
              <Link href={`/blog/${blog.id}`}>{blog.title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
};

export default Blog;
