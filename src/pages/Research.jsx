import { useState } from "react";
import { Link } from "react-router-dom";

import researchPage from "../data/researchPage.json";
import researchData from "../data/research.json";

import Container from "../Component/common/Container";

const Research = () => {
  // Search State
  const [search, setSearch] = useState("");

  // Category State
  const [category, setCategory] = useState("All");

  // Filter Research
  const filteredResearch = researchData.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      {/* Hero */}
      <section className="bg-blue-600 py-24 text-white">
        <Container>
          <h1 className="text-center text-5xl font-bold">
            {researchPage.hero.title}
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-center text-xl">
            {researchPage.hero.subtitle}
          </p>
        </Container>
      </section>

      {/* Search + Categories */}
      <section className="bg-white py-12">
        <Container>

          {/* Search */}
          <input
            type="text"
            placeholder={researchPage.search.placeholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-5 py-4 outline-none focus:border-blue-600"
          />

          {/* Categories */}
          <div className="mt-8 flex flex-wrap gap-3">
            {researchPage.categories.map((item) => (
              <button
                key={item.id}
                onClick={() => setCategory(item.name)}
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

      {/* Research Cards */}
      <section className="bg-slate-50 py-20">
        <Container>

          {filteredResearch.length === 0 ? (
            <div className="text-center text-2xl font-semibold text-gray-500">
              No Research Found
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredResearch.map((item) => (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl bg-white shadow-lg transition hover:-translate-y-2"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-52 w-full object-cover"
                  />

                  <div className="p-6">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-600">
                      {item.category}
                    </span>

                    <h3 className="mt-4 text-2xl font-bold">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-gray-600">
                      {item.description}
                    </p>

                    <Link
                      to={`/research/${item.id}`}
                      className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
                    >
                      Read More
                    </Link>

                  </div>
                </div>
              ))}
            </div>
          )}

        </Container>
      </section>
    </>
  );
};

export default Research;