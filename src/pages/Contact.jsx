import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
} from "lucide-react";

import contactData from "../data/contact.json";
import Container from "../Component/common/Container";
import Button from "../Component/common/Button";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      !form.name ||
      !form.email ||
      !form.subject ||
      !form.message
    ) {
      setError("Please fill in all fields.");
      return;
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSuccess("Your message has been sent successfully.");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <>
      {/* Hero */}

      <section className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 py-24 text-white">
        <Container>

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>

              <h1 className="text-5xl font-bold">
                {contactData.hero.title}
              </h1>

              <p className="mt-6 text-xl text-blue-100">
                {contactData.hero.subtitle}
              </p>

            </div>

            <div className="flex justify-center">

              <img
                src={contactData.hero.image}
                alt="Contact"
                className="w-full max-w-lg rounded-3xl shadow-2xl"
              />

            </div>

          </div>

        </Container>
      </section>

      {/* Contact */}

      <section className="bg-slate-50 py-24">

        <Container>

          <div className="grid gap-12 lg:grid-cols-2">

            {/* Left */}

            <div>

              <img
                src={contactData.contactInfo.image}
                alt="Support Team"
                className="mb-10 rounded-3xl shadow-xl"
              />

              <h2 className="mb-8 text-3xl font-bold">
                {contactData.contactInfo.title}
              </h2>

              <div className="space-y-6">

                <div className="flex gap-5 rounded-2xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-xl">

                  <Mail
                    className="text-blue-600"
                    size={28}
                  />

                  <div>

                    <h3 className="font-semibold">
                      Email
                    </h3>

                    <p className="text-gray-600">
                      {contactData.contactInfo.email}
                    </p>

                  </div>

                </div>

                <div className="flex gap-5 rounded-2xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-xl">

                  <Phone
                    className="text-blue-600"
                    size={28}
                  />

                  <div>

                    <h3 className="font-semibold">
                      Phone
                    </h3>

                    <p className="text-gray-600">
                      {contactData.contactInfo.phone}
                    </p>

                  </div>

                </div>

                <div className="flex gap-5 rounded-2xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-xl">

                  <MapPin
                    className="text-blue-600"
                    size={28}
                  />

                  <div>

                    <h3 className="font-semibold">
                      Address
                    </h3>

                    <p className="text-gray-600">
                      {contactData.contactInfo.address}
                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* Form */}

            <div className="rounded-3xl bg-white p-10 shadow-xl">

              <h2 className="text-3xl font-bold">
                {contactData.form.title}
              </h2>

              <p className="mt-3 mb-8 text-gray-600">
                {contactData.form.description}
              </p>

              {error && (
                <div className="mb-6 rounded-lg bg-red-100 p-4 text-red-600">
                  {error}
                </div>
              )}

              {success && (
                <div className="mb-6 flex items-center gap-2 rounded-lg bg-green-100 p-4 text-green-700">
                  <CheckCircle size={18} />
                  {success}
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="w-full rounded-xl border px-5 py-4 focus:border-blue-600 focus:outline-none"
                />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className="w-full rounded-xl border px-5 py-4 focus:border-blue-600 focus:outline-none"
                />

                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  className="w-full rounded-xl border px-5 py-4 focus:border-blue-600 focus:outline-none"
                />

                <textarea
                  rows="6"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  className="w-full rounded-xl border px-5 py-4 focus:border-blue-600 focus:outline-none"
                />

                <Button
                  type="submit"
                  className="flex items-center gap-2"
                >
                  <Send size={18} />
                  {contactData.form.button}
                </Button>

              </form>

            </div>

          </div>

        </Container>

      </section>
    </>
  );
};

export default Contact;