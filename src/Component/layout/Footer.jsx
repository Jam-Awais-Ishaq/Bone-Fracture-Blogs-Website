import { NavLink } from "react-router-dom";
import footerData from "../../data/footer.json";
import Container from "../common/Container";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white">

      <Container>

        {/* Top Section */}
        <div className="grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-5">

          {/* Company */}
          <div className="lg:col-span-2">

            <h2 className="text-3xl font-bold text-blue-400">
              {footerData.company.name}
            </h2>

            <p className="mt-5 leading-7 text-gray-300">
              {footerData.company.description}
            </p>

            {/* Contact */}

            <div className="mt-6 space-y-2 text-gray-300">

              <p>📧 info@medvisionai.com</p>

              <p>📍 Lahore, Pakistan</p>

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="mb-5 text-xl font-semibold">
              Quick Links
            </h3>

            <ul className="space-y-3">

              {footerData.quickLinks.map((item) => (

                <li key={item.id}>

                  <NavLink
                    to={item.path}
                    className="transition hover:text-blue-400"
                  >
                    {item.title}
                  </NavLink>

                </li>

              ))}

            </ul>

          </div>

          {/* Research */}

          <div>

            <h3 className="mb-5 text-xl font-semibold">
              Research
            </h3>

            <ul className="space-y-3">

              {footerData.research.map((item) => (

                <li key={item.id}>

                  <span className="text-gray-300">
                    {item.title}
                  </span>

                </li>

              ))}

            </ul>

          </div>

          {/* Newsletter */}

          <div>

            <h3 className="mb-5 text-xl font-semibold">
              Newsletter
            </h3>

            <p className="mb-4 text-gray-300">
              Subscribe to receive the latest AI healthcare research updates.
            </p>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500"
            />

            <button className="mt-4 w-full rounded-lg bg-blue-600 py-3 font-semibold transition hover:bg-blue-700">
              Subscribe
            </button>

          </div>

        </div>

        {/* Bottom */}

        <div className="flex flex-col items-center justify-between gap-5 border-t border-slate-700 py-6 md:flex-row">

          <p className="text-gray-400">
            {footerData.copyright}
          </p>

          {/* Social Icons */}

          <div className="flex gap-4 text-2xl">

            <a href="#" className="transition hover:text-blue-400">
              🌐
            </a>

            <a href="#" className="transition hover:text-blue-400">
              💼
            </a>

            <a href="#" className="transition hover:text-blue-400">
              📘
            </a>

            <a href="#" className="transition hover:text-blue-400">
              🐦
            </a>

          </div>

        </div>

      </Container>

    </footer>
  );
};

export default Footer;