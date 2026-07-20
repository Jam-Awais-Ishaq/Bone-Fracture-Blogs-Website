import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import faqData from "../data/faq.json";
import Container from "../Component/common/Container";
import FAQSection from "../Component/sections/FAQSection";

const FAQ = () => {
  const [search, setSearch] = useState("");

  const filteredFaqs = useMemo(() => {
    return faqData.filter((faq) => {
      const query = search.toLowerCase();

      return (
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query)
      );
    });
  }, [search]);

  return (
    <>
      {/* Hero */}

      <section className="bg-blue-600 py-24 text-white">
        <Container>
          <h1 className="text-center text-5xl font-bold">
            Frequently Asked Questions
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-center text-xl">
            Find answers to the most common questions about MedVision AI,
            our research, AI-powered healthcare solutions, and bone
            fracture detection.
          </p>
        </Container>
      </section>

      {/* FAQ */}

      <section className="bg-slate-50 py-20">
        <Container>

          {/* Search */}

          <div className="relative mx-auto mb-12 max-w-2xl">

            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search FAQs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-300 py-4 pl-12 pr-4 outline-none transition focus:border-blue-600"
            />

          </div>

          {filteredFaqs.length > 0 ? (
            <FAQSection faqs={filteredFaqs} />
          ) : (
            <div className="rounded-2xl bg-white p-12 text-center shadow">
              <h2 className="text-2xl font-bold text-gray-800">
                No FAQs Found
              </h2>

              <p className="mt-3 text-gray-600">
                Try searching with another keyword.
              </p>
            </div>
          )}

        </Container>
      </section>
    </>
  );
};

export default FAQ;