import newsletterData from "../../data/newsletter.json";
import Container from "../common/Container";
import Button from "../common/Button";

const Newsletter = () => {
  return (
    <section className="bg-blue-600 py-20">
      <Container>

        <div className="mx-auto max-w-3xl text-center">

          <h2 className="text-4xl font-bold text-white">
            {newsletterData.title}
          </h2>

          <p className="mt-5 text-lg text-blue-100">
            {newsletterData.description}
          </p>

          <form className="mt-10 flex flex-col gap-4 sm:flex-row">

            <input
              type="email"
              placeholder={newsletterData.placeholder}
              className="w-full rounded-lg border border-gray-300 px-5 py-4 outline-none focus:border-white"
            />

            <Button className="bg-white text-blue-600 hover:bg-gray-100">
              {newsletterData.buttonText}
            </Button>

          </form>

        </div>

      </Container>
    </section>
  );
};

export default Newsletter;