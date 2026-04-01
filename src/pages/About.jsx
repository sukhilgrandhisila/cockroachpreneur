export default function About() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">About Cockroachpreneur</h2>

      {/* Image Grid */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <img
          src="https://images.unsplash.com/photo-1556761175-4b46a572b786"
          className="rounded-lg w-full h-48 object-cover"
          alt="startup teamwork"
        />
        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
          className="rounded-lg w-full h-48 object-cover"
          alt="business planning"
        />
        <img
          src="https://images.unsplash.com/photo-1507679799987-c73779587ccf"
          className="rounded-lg w-full h-48 object-cover"
          alt="entrepreneur thinking"
        />
      </div>

      {/* Meaning */}
      <section className="mb-6">
        <h3 className="text-xl font-semibold mb-2"> What is a Cockroachpreneur?</h3>
        <p>
          The term <strong>“Cockroachpreneur”</strong> refers to entrepreneurs who build
          resilient, sustainable businesses that can survive tough environments.
          Instead of chasing rapid growth or hype, they focus on survival, steady
          progress, and long-term success.
        </p>
      </section>

      {/* Origin */}
      <section className="mb-6">
        <h3 className="text-xl font-semibold mb-2"> Origin of the Term</h3>
        <p>
          The concept of a cockroach startup was popularized by startup communities
          and investors as a contrast to “unicorn startups.” While unicorns aim for
          billion-dollar valuations, cockroachpreneurs focus on staying alive,
          adapting, and growing sustainably—even in difficult market conditions.
        </p>
      </section>

      {/* Who invented */}
      <section className="mb-6">
        <h3 className="text-xl font-semibold mb-2"> Who Popularized It?</h3>
        <p>
          The term gained popularity through discussions in the global startup
          ecosystem and was widely referenced by entrepreneurs and venture capital
          communities. It became especially relevant during economic downturns,
          where survival mattered more than rapid scaling.
        </p>
      </section>

      {/* Characteristics */}
      <section className="mb-6">
        <h3 className="text-xl font-semibold mb-2"> Key Characteristics</h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>Focus on profitability over hype</li>
          <li>Bootstrapped or minimal funding</li>
          <li>Adaptability in uncertain markets</li>
          <li>Long-term sustainability</li>
          <li>Strong cost control and discipline</li>
        </ul>
      </section>

      {/* Comparison */}
      <section>
        <h3 className="text-xl font-semibold mb-2"> Cockroach vs Unicorn</h3>
        <p>
          Unlike unicorn startups that prioritize rapid growth and valuation,
          cockroachpreneurs prioritize resilience and independence. Their goal
          is not to “exit fast” but to build something that lasts.
        </p>
      </section>
    </div>
  );
}