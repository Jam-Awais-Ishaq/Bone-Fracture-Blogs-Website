import featuresData from "../../data/features.json";
import Container from "../common/Container";

import {
  Scan,
  Brain,
  Microscope,
  Database,
  HeartPulse,
  Eye,
  ArrowRight,
} from "lucide-react";

const iconMap = {
  Scan,
  Brain,
  Microscope,
  Database,
  HeartPulse,
  Eye,
};

const Features = () => {
  return (
    <section className="bg-slate-50 py-24">
      <Container>

        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            Why Choose MedVision AI
          </span>

          <h2 className="mt-6 text-4xl font-bold text-gray-900 md:text-5xl">
            AI Solutions for Modern Healthcare
          </h2>

          <p className="mt-5 text-lg text-gray-600">
            Explore intelligent healthcare technologies that improve
            diagnosis, medical imaging, disease detection and clinical
            decision-making.
          </p>

        </div>

        {/* Cards */}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {featuresData.map((feature) => {

            const Icon = iconMap[feature.icon];

            return (

              <div
                key={feature.id}
                className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-600 hover:shadow-xl"
              >

                {/* Icon */}

                <div className="mb-6 inline-flex rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 p-4 text-white">

                  <Icon size={32} />

                </div>

                {/* Title */}

                <h3 className="text-2xl font-bold text-gray-900">

                  {feature.title}

                </h3>

                {/* Description */}

                <p className="mt-4 leading-7 text-gray-600">

                  {feature.description}

                </p>

                {/* Button */}

                <button className="mt-8 flex items-center gap-2 font-semibold text-blue-600 transition group-hover:gap-4">

                  Learn More

                  <ArrowRight size={18} />

                </button>

              </div>

            );

          })}

        </div>

      </Container>
    </section>
  );
};

export default Features;