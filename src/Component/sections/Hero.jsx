import heroData from "../../data/hero.json";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* Background Blur */}
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl"></div>
      <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-cyan-200/30 blur-3xl"></div>

      <div className="mx-auto flex min-h-screen max-w-7xl flex-col-reverse items-center justify-between gap-12 px-6 py-20 lg:flex-row">
        
        {/* Left Content */}
        <div className="max-w-2xl text-center lg:text-left">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            AI Healthcare Research
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight text-gray-900 md:text-6xl">
            {heroData.title}
          </h1>

          <p className="mt-6 text-xl text-gray-600">
            {heroData.subtitle}
          </p>

          <p className="mt-4 text-gray-500 leading-8">
            {heroData.description}
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start">
            <button className="rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white shadow-lg transition hover:bg-blue-700 hover:shadow-xl">
              {heroData.buttons.primary}
            </button>

            <button className="rounded-xl border border-blue-600 px-7 py-3 font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white">
              {heroData.buttons.secondary}
            </button>
          </div>

          {/* Stats */}
          <div className="mt-14 grid grid-cols-3 gap-5">
            {heroData.stats.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-white p-6 text-center shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
              >
                <h2 className="text-3xl font-bold text-blue-600">
                  {item.number}
                </h2>

                <p className="mt-2 text-sm text-gray-600">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center">
          <img
            src={heroData.image}
            alt="AI Healthcare"
            className="w-full max-w-xl rounded-3xl object-cover drop-shadow-2xl"
          />

          {/* Floating Card */}
          <div className="absolute -bottom-6 left-6 rounded-2xl bg-white p-5 shadow-xl">
            <p className="text-sm text-gray-500">
              AI Prediction Accuracy
            </p>

            <h3 className="text-3xl font-bold text-blue-600">
              98.7%
            </h3>
          </div>

          {/* Floating Badge */}
          <div className="absolute top-6 right-6 rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-lg">
            Deep Learning
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;