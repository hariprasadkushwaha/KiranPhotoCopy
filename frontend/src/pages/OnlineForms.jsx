import FloatingActions from "../components/FloatingActions";
import Footer from "../components/Footer";
import PageTransition from "../layouts/PageTransition";
import LatestForms from "../sections/LatestForms";

const OnlineForms = () => {
  return (
    <PageTransition>
      <main className="bg-white text-slate-950">
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 px-5 pb-16 pt-44 text-center text-white sm:px-6 lg:px-8">
          <div className="absolute -left-24 top-28 h-72 w-72 rounded-full bg-orange-400/25 blur-3xl" />
          <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl" />
          <div className="relative mx-auto max-w-7xl">
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-orange-300">
              Online forms
            </p>
            <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Latest active forms with guided application support
            </h1>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-blue-50">
              Check important deadlines and apply for SSC, Railway,
              Scholarship, MP Board, CUET and other online forms with help from
              Kiran Photo Copy.
            </p>
          </div>
        </section>

        <LatestForms />
        <Footer />
        <FloatingActions />
      </main>
    </PageTransition>
  );
};

export default OnlineForms;
