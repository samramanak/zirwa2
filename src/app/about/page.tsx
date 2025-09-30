import React from "react";
import Image from "next/image";

const About: React.FC = () => {
  return (
    <main className="min-h-screen flex flex-col items-center bg-gray-50">
      {/* Hero / Front image */}
      <section className="w-full max-w-4xl mt-12 px-4">
        <div className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden shadow-lg">
          <Image
            src="/about-front.jpg"        
            alt="About-front.jpg"
            fill                          
            style={{ objectFit: "cover" }}
            sizes="(max-width: 768px) 100vw, 800px"
          />
        </div>
      </section>

      {/* Content card */}
      <section className="w-full max-w-3xl mt-8 px-4">
        <div className="bg-white rounded-2xl shadow-md p-6 md:p-10">
          <h1 className="text-3xl md:text-4xl font-semibold mb-4">About</h1>
          <p className="text-gray-700 leading-relaxed mb-4">
            Ye About page hai. Yahan aap apne project, service, ya company ka
            chhota sa taaruf likh sakte hain. Tailwind CSS istimal kar ke page
            responsive aur modern dikh raha hai.
          </p>

          <h2 className="text-xl font-medium mt-6 mb-2">Mission</h2>
          <p className="text-gray-600 mb-4">
            Hamara maqsad quality work dena aur users ko acha experience provide
            karna hai. Aap yahan apne mission aur values add kar sakte hain.
          </p>

          <div className="flex gap-3 mt-4">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-sm hover:bg-blue-700">
              Contact
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              Learn more
            </button>
          </div>
        </div>
      </section>

      <footer className="w-full max-w-4xl px-4 mt-10 mb-12 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Your Company. All rights reserved.
      </footer>
    </main>
  );
};

export default About;