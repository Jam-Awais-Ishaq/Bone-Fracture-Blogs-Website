import { useMemo, useState } from "react";

import blogsPage from "../data/blogsPage.json";
import blogs from "../data/blogs.json";

import Container from "../Component/common/Container";
import BlogCard from "../Component/cards/BlogCard";

const Blogs = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  const filteredBlogs = useMemo(() => {
    let data = blogs.filter((blog) => {
      const matchesSearch = blog.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || blog.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sortBy === "newest") {
      data.sort((a, b) => b.id - a.id);
    } else {
      data.sort((a, b) => a.id - b.id);
    }

    return data;
  }, [search, category, sortBy]);

  const totalPages = Math.ceil(
    filteredBlogs.length / itemsPerPage
  );

  const startIndex = (currentPage - 1) * itemsPerPage;

  const paginatedBlogs = filteredBlogs.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <>
      {/* Hero */}

      <section className="bg-blue-600 py-24 text-white">
        <Container>
          <h1 className="text-center text-5xl font-bold">
            {blogsPage.hero.title}
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-center text-xl">
            {blogsPage.hero.subtitle}
          </p>
        </Container>
      </section>

      {/* Search */}

      <section className="py-12">
        <Container>

          <input
            type="text"
            placeholder={blogsPage.search.placeholder}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-lg border border-gray-300 px-5 py-4 outline-none focus:border-blue-600"
          />

          {/* Sort */}

          <div className="mt-6 flex justify-end">

            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border px-4 py-2"
            >
              <option value="newest">
                Newest First
              </option>

              <option value="oldest">
                Oldest First
              </option>

            </select>

          </div>

          {/* Categories */}

          <div className="mt-8 flex flex-wrap gap-3">

            {blogsPage.categories.map((item) => (

              <button
                key={item.id}
                onClick={() => {
                  setCategory(item.name);
                  setCurrentPage(1);
                }}
                className={`rounded-full px-5 py-2 transition ${
                  category === item.name
                    ? "bg-blue-600 text-white"
                    : "border hover:bg-blue-600 hover:text-white"
                }`}
              >
                {item.name}
              </button>

            ))}

          </div>

        </Container>
      </section>

      {/* Blog Cards */}

      <section className="bg-slate-50 py-20">

        <Container>

          {paginatedBlogs.length === 0 ? (

            <div className="text-center text-2xl font-semibold text-gray-500">
              No Blogs Found
            </div>

          ) : (

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

              {paginatedBlogs.map((blog) => (

                <BlogCard
                  key={blog.id}
                  blog={blog}
                />

              ))}

            </div>

          )}

          {/* Pagination */}

          <div className="mt-12 flex items-center justify-center gap-4">

            <button
              onClick={() =>
                setCurrentPage((prev) =>
                  Math.max(prev - 1, 1)
                )
              }
              disabled={currentPage === 1}
              className="rounded-lg bg-gray-200 px-4 py-2 disabled:opacity-50"
            >
              Previous
            </button>

            <span className="font-semibold">
              Page {currentPage} of {totalPages || 1}
            </span>

            <button
              onClick={() =>
                setCurrentPage((prev) =>
                  Math.min(prev + 1, totalPages)
                )
              }
              disabled={
                currentPage === totalPages ||
                totalPages === 0
              }
              className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
            >
              Next
            </button>

          </div>

        </Container>

      </section>

    </>
  );
};

export default Blogs;