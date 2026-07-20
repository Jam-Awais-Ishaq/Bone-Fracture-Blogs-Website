import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, Clock, User } from "lucide-react";

const BlogCard = ({ blog }) => {
  return (
    <article className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

      {/* Blog Image */}

      <div className="overflow-hidden">

        <img
          src={blog.image}
          alt={blog.title}
          className="h-60 w-full object-cover transition duration-500 group-hover:scale-110"
        />

      </div>

      {/* Content */}

      <div className="p-6">

        {/* Category */}

        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-600">
          {blog.category}
        </span>

        {/* Title */}

        <h3 className="mt-5 text-2xl font-bold text-gray-900 transition group-hover:text-blue-600">
          {blog.title}
        </h3>

        {/* Description */}

        <p className="mt-4 leading-7 text-gray-600">
          {blog.description}
        </p>

        {/* Meta */}

        <div className="mt-6 space-y-3 text-sm text-gray-500">

          <div className="flex items-center gap-2">
            <User size={16} />
            <span>{blog.author}</span>
          </div>

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-2">
              <CalendarDays size={16} />
              <span>{blog.date}</span>
            </div>

            <div className="flex items-center gap-2">
              <Clock size={16} />
              <span>{blog.readingTime}</span>
            </div>

          </div>

        </div>

        {/* Button */}

        <Link
          to={`/blogs/${blog.id}`}
          className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:gap-4"
        >
          Read Full Article

          <ArrowRight size={18} />

        </Link>

      </div>

    </article>
  );
};

export default BlogCard;