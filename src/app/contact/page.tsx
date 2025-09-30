import React from "react";
import Image from "next/image";

const Contact: React.FC = () => {
  return (
    <div className="flex flex-col items-center text-center">
      {/* Picture */}
      <Image
        src="/contact.jpg"
        alt="Contact.jpg"
        width={300}
        height={200}
        className="rounded-2xl shadow-md"
      />

      {/* Heading */}
      <h1 className="text-3xl font-bold mt-6">Contact Us</h1>
      <p className="text-gray-600 mt-2 max-w-xl">
        Agar aapko koi sawal hai ya feedback dena chahte ho to neeche form
        bhar ke hume message bhej sakte ho.
      </p>

      {/* Contact Form */}
      <form className="mt-6 w-full max-w-md bg-white p-6 rounded-xl shadow-lg space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border rounded-lg p-2"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border rounded-lg p-2"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border rounded-lg p-2 h-24"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;