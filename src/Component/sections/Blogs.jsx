import blogs from "../../data/blogs.json";
import BlogCard from "../cards/BlogCard";

const Blogs = () => {
  return (
    <section className="bg-slate-50 py-20">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-12 text-center">

          <h2 className="text-4xl font-bold">
            Latest Blogs
          </h2>

          <p className="mt-3 text-gray-600">
            Read our latest AI Healthcare articles.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {blogs.map((blog) => (
            <BlogCard
              key={blog.id}
              blog={blog}
            />
          ))}

        </div>

      </div>

    </section>
  );
};

export default Blogs;