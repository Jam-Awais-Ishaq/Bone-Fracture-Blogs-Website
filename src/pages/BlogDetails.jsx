import { useParams, Link } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  User,
  ArrowLeft,
  Download,
  Share2,
} from "lucide-react";

import blogDetails from "../data/blogDetails.json";
import Container from "../Component/common/Container";

const BlogDetails = () => {
  const { id } = useParams();

  const blog = blogDetails.find(
    (item) => item.id === Number(id)
  );

  if (!blog) {
    return (
      <Container>
        <div className="py-24 text-center">
          <h1 className="text-5xl font-bold">
            Blog Not Found
          </h1>
        </div>
      </Container>
    );
  }

  return (
    <>
      {/* Hero */}

      <section className="bg-gradient-to-r from-blue-700 to-cyan-600 py-24 text-white">

        <Container>

          <span className="rounded-full bg-white/20 px-4 py-2">
            {blog.category}
          </span>

          <h1 className="mt-6 max-w-4xl text-5xl font-bold">
            {blog.title}
          </h1>

          <div className="mt-8 flex flex-wrap gap-6 text-sm">

            <div className="flex items-center gap-2">
              <User size={18} />
              {blog.author}
            </div>

            <div className="flex items-center gap-2">
              <CalendarDays size={18} />
              {blog.date}
            </div>

            <div className="flex items-center gap-2">
              <Clock size={18} />
              {blog.readingTime}
            </div>

          </div>

        </Container>

      </section>

      {/* Content */}

      <section className="py-20">

        <Container>

          <img
            src={blog.image}
            alt={blog.title}
            className="mb-12 h-[500px] w-full rounded-3xl object-cover shadow-xl"
          />

          {/* Overview */}

          <p className="text-lg leading-9 text-gray-700">
            {blog.overview}
          </p>

          {/* Table of Contents */}

          <div className="mt-14 rounded-2xl bg-slate-100 p-8">

            <h2 className="mb-5 text-2xl font-bold">
              Table of Contents
            </h2>

            <ul className="space-y-3">

              {blog.sections.map((section, index) => (

                <li key={index}>
                  {index + 1}. {section.heading}
                </li>

              ))}

            </ul>

          </div>

          {/* Sections */}

          {blog.sections.map((section, index) => (

            <div
              key={index}
              className="mt-14"
            >

              <h2 className="mb-5 text-3xl font-bold">
                {section.heading}
              </h2>

              <p className="leading-9 text-gray-700">
                {section.content}
              </p>

            </div>

          ))}

          {/* Tags */}

          <div className="mt-14">

            <h3 className="mb-5 text-2xl font-bold">
              Tags
            </h3>

            <div className="flex flex-wrap gap-3">

              {blog.tags.map((tag, index) => (

                <span
                  key={index}
                  className="rounded-full bg-blue-100 px-4 py-2 text-blue-600"
                >
                  #{tag}
                </span>

              ))}

            </div>

          </div>

          {/* Buttons */}

          <div className="mt-16 flex flex-wrap gap-4">

            <a
              href={blog.pdf}
              download
              className="flex items-center gap-2 rounded-lg bg-green-600 px-6 py-3 text-white hover:bg-green-700"
            >
              <Download size={18} />
              Download PDF
            </a>

            <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700">
              <Share2 size={18} />
              Share Article
            </button>

          </div>

          {/* Back */}

          <Link
            to="/blogs"
            className="mt-16 inline-flex items-center gap-2 rounded-lg border border-blue-600 px-6 py-3 text-blue-600 transition hover:bg-blue-600 hover:text-white"
          >
            <ArrowLeft size={18} />
            Back to Blogs
          </Link>

        </Container>

      </section>
    </>
  );
};

export default BlogDetails;