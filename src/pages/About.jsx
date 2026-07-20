import aboutData from "../data/about.json";
import Container from "../Component/common/Container";
import SectionHeading from "../Component/common/SectionHeading";
import SectionDescription from "../Component/common/SectionDescription";

const About = () => {
  return (
    <>
      {/* ================= Hero ================= */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 py-24 text-white">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left */}
            <div>
              <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold">
                About MedVision AI
              </span>

              <h1 className="mt-6 text-5xl font-bold leading-tight lg:text-6xl">
                {aboutData.hero.title}
              </h1>

              <p className="mt-6 text-lg leading-8 text-blue-100">
                {aboutData.hero.subtitle}
              </p>
            </div>

            {/* Right */}
            <div className="flex justify-center">
              <img
                src={aboutData.hero.image}
                alt="About Hero"
                className="w-full max-w-xl rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* ================= Story ================= */}
      <section className="py-24">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            {/* Image */}
            <div>
              <img
                src={aboutData.story.image}
                alt="Our Story"
                className="rounded-3xl shadow-xl"
              />
            </div>

            {/* Content */}
            <div>
              <SectionHeading title={aboutData.story.title} />

              <SectionDescription
                description={aboutData.story.description}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* ================= Mission & Vision ================= */}
      <section className="bg-slate-50 py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Mission */}
            <div className="rounded-3xl bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <img
                src={aboutData.mission.image}
                alt="Mission"
                className="mb-6 h-60 w-full rounded-2xl object-cover"
              />

              <SectionHeading title={aboutData.mission.title} />

              <SectionDescription
                description={aboutData.mission.description}
              />
            </div>

            {/* Vision */}
            <div className="rounded-3xl bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <img
                src={aboutData.vision.image}
                alt="Vision"
                className="mb-6 h-60 w-full rounded-2xl object-cover"
              />

              <SectionHeading title={aboutData.vision.title} />

              <SectionDescription
                description={aboutData.vision.description}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-blue-600 py-24 text-white">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-4xl font-bold">
              Building the Future of AI Healthcare
            </h2>

            <p className="mt-6 text-lg leading-8 text-blue-100">
              MedVision AI is dedicated to advancing healthcare through
              Artificial Intelligence, Medical Imaging, and Deep Learning
              research. Our goal is to make innovative healthcare knowledge
              accessible to students, researchers, and professionals worldwide.
            </p>

            <button className="mt-10 rounded-xl bg-white px-8 py-4 font-semibold text-blue-600 transition hover:bg-slate-100">
              Explore Research
            </button>
          </div>
        </Container>
      </section>
    </>
  );
};

export default About;