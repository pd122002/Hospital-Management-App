import React from 'react';

export default function AboutDoctor() {
  return (
    <section>
      <div className=" flex flex-col items-center max-md:px-4">
        {/* Section Header */}
        <h2 className="text-3xl font-semibold text-center">Meet Doctor</h2>
        <p className="text-sm text-slate-500 text-center mt-2 max-w-md">
          A visual collection of our most recent works - each piece crafted with intention, emotion and style.
        </p>

        {/* Content */}
        <div className="mt-10 max-w-4xl w-full flex flex-col md:flex-row items-center justify-center gap-8">
          {/* Doctor Image */}
          <img
            src="https://images.unsplash.com/photo-1555212697-194d092e3b8f?q=80&w=830&h=844&auto=format&fit=crop"
            alt="Dr. Ashish Keshri"
            className="w-full max-w-sm rounded-xl h-auto object-cover"
          />

          {/* Doctor Details */}
          <div className="flex-1 flex flex-col gap-4">
            <h3 className="text-3xl font-semibold">Dr. Ashish Keshri</h3>
            <p className="text-sm text-slate-500 mt-2">
              Ship Beautiful Frontends Without the Overhead — Customizable, Scalable and Developer-Friendly UI
              Components.
            </p>

            {/* Features */}
            <div className="flex flex-col gap-6 mt-6">
              {[
                {
                  title: 'Lightning-Fast Performance',
                  desc: 'Built with speed — minimal load times and optimized.',
                  img: 'https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/aboutSection/flashEmoji.png',
                },
                {
                  title: 'Beautifully Designed Components',
                  desc: 'Modern, pixel-perfect UI components ready for any project.',
                  img: 'https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/aboutSection/colorsEmoji.png',
                },
                {
                  title: 'Plug-and-Play Integration',
                  desc: 'Simple setup with support for React, Next.js and Tailwind CSS.',
                  img: 'https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/aboutSection/puzzelEmoji.png',
                },
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-indigo-50 border border-indigo-200 rounded">
                    <img src={feature.img} alt={feature.title} className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-medium text-slate-600">{feature.title}</h4>
                    <p className="text-sm text-slate-500">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
