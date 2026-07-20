import { Link, useParams } from "react-router-dom";
import researchDetails from "../data/researchDetails.json";
import Container from "../Component/common/Container";

const ResearchDetails = () => {

  const { id } = useParams();

  const research = researchDetails.find(
    (item) => item.id === Number(id)
  );

  if (!research) {
    return (
      <Container>
        <div className="py-20 text-center">
          <h1 className="text-5xl font-bold">
            Research Not Found
          </h1>
        </div>
      </Container>
    );
  }

  return (
    <>
      {/* Hero */}

      <section className="bg-blue-600 py-24 text-white">

        <Container>

          <h1 className="text-5xl font-bold">

            {research.title}

          </h1>

          <div className="mt-6 flex flex-wrap gap-6">

            <span>👤 {research.author}</span>

            <span>📅 {research.date}</span>

            <span>🏷️ {research.category}</span>

          </div>

        </Container>

      </section>

      {/* Content */}

      <section className="py-20">

        <Container>

          <img
            src={research.image}
            alt={research.title}
            className="mb-10 h-[450px] w-full rounded-xl object-cover"
          />

          {/* Overview */}

          <h2 className="mb-4 text-3xl font-bold">
            Research Overview
          </h2>

          <p className="leading-8 text-gray-700">
            {research.overview}
          </p>

          {/* Objectives */}

          <h2 className="mt-12 mb-4 text-3xl font-bold">
            Objectives
          </h2>

          <ul className="space-y-3">

            {research.objectives.map((objective, index) => (

              <li key={index} className="text-gray-700">

                ✅ {objective}

              </li>

            ))}

          </ul>

          {/* Dataset */}

          <h2 className="mt-12 mb-4 text-3xl font-bold">
            Dataset
          </h2>

          <p className="text-gray-700">

            {research.dataset}

          </p>

          {/* Accuracy */}

          <h2 className="mt-12 mb-4 text-3xl font-bold">
            Accuracy
          </h2>

          <div className="inline-block rounded-lg bg-green-100 px-5 py-3 text-2xl font-bold text-green-700">

            {research.accuracy}

          </div>

          {/* Technologies */}

          <h2 className="mt-12 mb-4 text-3xl font-bold">
            Technologies Used
          </h2>

          <div className="flex flex-wrap gap-4">

            {research.technologies.map((tech, index) => (

              <span
                key={index}
                className="rounded-full bg-blue-100 px-4 py-2 text-blue-700"
              >
                {tech}
              </span>

            ))}

          </div>

          {/* Back Button */}

          <Link
            to="/research"
            className="mt-12 inline-block rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
          >
            ← Back to Research
          </Link>

        </Container>

      </section>
      <section className="bg-slate-100 py-8">
  <Container>
    <div className="grid gap-6 md:grid-cols-4">

      <div className="rounded-xl bg-white p-5 shadow">
        <h3 className="text-sm text-gray-500">Author</h3>
        <p className="mt-2 font-semibold">{research.author}</p>
      </div>

      <div className="rounded-xl bg-white p-5 shadow">
        <h3 className="text-sm text-gray-500">Published</h3>
        <p className="mt-2 font-semibold">{research.date}</p>
      </div>

      <div className="rounded-xl bg-white p-5 shadow">
        <h3 className="text-sm text-gray-500">Reading Time</h3>
        <p className="mt-2 font-semibold">{research.readingTime}</p>
      </div>

      <div className="rounded-xl bg-white p-5 shadow">
        <h3 className="text-sm text-gray-500">Category</h3>
        <p className="mt-2 font-semibold">{research.category}</p>
      </div>

    </div>
  </Container>
</section>
    </>
  );
};

export default ResearchDetails;