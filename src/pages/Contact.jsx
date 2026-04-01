import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // simulate submission (you can connect backend later)
    console.log("Form submitted:", form);

    setSubmitted(true);

    // reset form
    setForm({
      name: "",
      email: "",
      message: "",
    });

    // hide success after 3 sec
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Contact</h2>

      {submitted && (
        <div className="mb-4 p-3 border text-center">
          ✅ Message sent successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-2 border bg-transparent"
          placeholder="Name"
          required
        />

        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-2 border bg-transparent"
          placeholder="Email"
          required
        />

        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          className="w-full p-2 border bg-transparent"
          placeholder="Message"
          required
        />

        <button
          type="submit"
          className="border w-full py-2 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}