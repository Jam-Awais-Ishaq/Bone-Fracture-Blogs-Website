import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQSection = ({ faqs }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="space-y-5">
      {faqs.map((faq, index) => (
        <div
          key={faq.id}
          className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
        >
          <button
            onClick={() => toggleFAQ(index)}
            className="flex w-full items-center justify-between px-6 py-5 text-left"
          >
            <h3 className="pr-4 text-lg font-semibold text-gray-900">
              {faq.question}
            </h3>

            {activeIndex === index ? (
              <ChevronUp
                size={22}
                className="text-blue-600"
              />
            ) : (
              <ChevronDown
                size={22}
                className="text-gray-500"
              />
            )}
          </button>

          <div
            className={`grid transition-all duration-300 ${
              activeIndex === index
                ? "grid-rows-[1fr]"
                : "grid-rows-[0fr]"
            }`}
          >
            <div className="overflow-hidden">
              <p className="border-t border-gray-100 px-6 py-5 leading-8 text-gray-600">
                {faq.answer}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FAQSection;