import {
  FileText,
  Brain,
  FlaskConical,
  Users,
} from "lucide-react";

import statistics from "../../data/statistics.json";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import SectionDescription from "../common/SectionDescription";
import StatisticsCard from "../cards/StatisticsCard";

const icons = [
  FileText,
  Brain,
  FlaskConical,
  Users,
];

const Statistics = () => {
  return (
    <section className="bg-slate-50 py-20">
      <Container>

        <div className="mx-auto mb-14 max-w-3xl text-center">

          <SectionHeading title="Our Statistics" />

          <SectionDescription
            description="MedVision AI continues to grow through advanced research, intelligent AI models, and innovative healthcare solutions."
          />

        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {statistics.map((item, index) => (

            <StatisticsCard
              key={item.id}
              number={item.number}
              suffix={item.suffix}
              title={item.title}
              icon={icons[index]}
            />

          ))}

        </div>

      </Container>
    </section>
  );
};

export default Statistics;