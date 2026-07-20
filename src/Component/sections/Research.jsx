import researchData from "../../data/research.json";

const Research = () => {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mb-14 text-center">

          <h2 className="text-4xl font-bold text-gray-900">
            Research Categories
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            Explore our AI-powered medical research domains.
          </p>

        </div>

        {/* Cards */}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {researchData.map((item) => (

            <div
              key={item.id}
              className="group overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              {/* Image */}

              <div className="h-60 overflow-hidden">

                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

              </div>

              {/* Content */}

              <div className="p-6">

                <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-600">

                  {item.category}

                </span>

                <h3 className="mt-4 text-2xl font-bold text-gray-900">

                  {item.title}

                </h3>

                <p className="mt-4 leading-7 text-gray-600">

                  {item.description}

                </p>

                <button className="mt-8 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">

                  Learn More

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Research;