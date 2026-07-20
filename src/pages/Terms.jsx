import termsData from "../data/terms.json";
import Container from "../Component/common/Container";

const Terms = () => {
  return (
    <>
      <section className="bg-blue-600 py-24 text-white">
        <Container>

          <h1 className="text-center text-5xl font-bold">
            {termsData.title}
          </h1>

          <p className="mt-6 text-center">
            Last Updated: {termsData.lastUpdated}
          </p>

        </Container>
      </section>

      <section className="bg-slate-50 py-20">
        <Container>

          <div className="rounded-3xl bg-white p-10 shadow-lg">

            {termsData.sections.map((section, index) => (

              <div
                key={index}
                className="mb-10 last:mb-0"
              >

                <h2 className="mb-4 text-3xl font-bold">
                  {section.heading}
                </h2>

                <p className="leading-8 text-gray-600">
                  {section.content}
                </p>

              </div>

            ))}

          </div>

        </Container>
      </section>
    </>
  );
};

export default Terms;