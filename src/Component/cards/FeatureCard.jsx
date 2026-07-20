const FeatureCard = ({ feature }) => {
  return (
    <div className="group overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

      {/* Image */}

      <div className="h-56 overflow-hidden">

        <img
          src={feature.image}
          alt={feature.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

      </div>

      {/* Content */}

      <div className="p-6">

        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-600">
          {feature.category}
        </span>

        <h3 className="mt-4 text-2xl font-bold text-gray-900">
          {feature.title}
        </h3>

        <p className="mt-4 leading-7 text-gray-600">
          {feature.description}
        </p>

        <button className="mt-8 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">
          Learn More
        </button>

      </div>

    </div>
  );
};

export default FeatureCard;