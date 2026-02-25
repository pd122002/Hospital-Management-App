import About from "@/app/_components/About";
import AboutDoctor from "@/app/_components/AboutDoctor";
import CommonEyeProb from "@/app/_components/CommonEyeProb";
import Footer from "@/app/_components/Footer";
import Testimonial from "@/app/_components/Testimonials";

export default async function Home() {

  return (
    <div className="w-full min-h-screen bg-gray-100">
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ">

        {/* About Section - Light Gray Background */}
        <section className="min-h-screen flex items-center justify-center py-16">
          <About />
        </section>

        {/* About Doctor Section - White Background */}
        <section className="">
          <AboutDoctor />
        </section>

        {/* Common Eye Problems Section - Light Gray Background */}
        <section className="py-16 bg-gray-50 rounded-lg shadow-sm mt-8">
          <CommonEyeProb />
        </section>

        {/* Testimonial Section - White Background */}
        <section className="py-16 bg-white rounded-lg shadow-sm mt-8">
          <Testimonial />
        </section>
      </main>

      {/* Footer - Full Width */}
      <Footer />
    </div>
  );
}
