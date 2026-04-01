import Carousel from "../components/Carousel";

export default function Home() {
  return (
    <div className="p-6">

      {/* Hero Section */}
      <section className="text-center py-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 dark:text-white">
          Build Like a Cockroachpreneur
        </h1>
        <p className="max-w-2xl mx-auto text-lg">
          Not every startup needs to be a unicorn. Some are built to survive,
          adapt, and thrive quietly — no matter the conditions.
        </p>
      </section>

      {/* Carousel */}
      <div className="mb-12">
        <Carousel />
      </div>

      {/* Features Section */}
      <section className="grid md:grid-cols-3 gap-6 text-center mb-12">
        <div className="border p-6 rounded-lg">
          <h3 className="font-semibold text-xl mb-2"> Resilience</h3>
          <p>
            Built to survive tough markets and unexpected challenges without collapsing.
          </p>
        </div>

        <div className="border p-6 rounded-lg">
          <h3 className="font-semibold text-xl mb-2"> Sustainable Growth</h3>
          <p>
            Focus on steady, realistic progress instead of chasing hype.
          </p>
        </div>

        <div className="border p-6 rounded-lg">
          <h3 className="font-semibold text-xl mb-2"> Profit First</h3>
          <p>
            Prioritize profitability and independence over heavy funding.
          </p>
        </div>
      </section>

      {/* Info Section */}
      <section className="max-w-3xl mx-auto text-center mb-12">
        <h2 className="text-2xl font-bold mb-4">
          What is a Cockroachpreneur?
        </h2>
        <p>
          A cockroachpreneur is someone who builds a business that can endure
          uncertainty. Unlike fast-scaling startups, they focus on adaptability,
          resourcefulness, and long-term sustainability.
        </p>
      </section>

      {/* CTA Section */}
      <section className="text-center border p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-3">
          Start Thinking Differently
        </h2>
        <p className="mb-4">
          You don’t need millions in funding to succeed. You need strategy,
          discipline, and resilience.
        </p>

        <a
          href="/about"
          className="border px-6 py-2 inline-block hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition"
        >
          Learn More
        </a>
      </section>

    </div>
  );
}