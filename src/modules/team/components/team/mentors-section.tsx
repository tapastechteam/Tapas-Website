const mentors = [
  {
    name: 'Dr. Nivedita Shreyans',
    image: '/mentors/nivedita-shreyans.jpeg',
    description:
      "Dr. Nivedita Shreyans is an eminent educationist and Director of Youth Programs & PR at the Heartfulness Institute and Pillai Group of Institutions. With significant contributions to education, corporate relations, wellness, and meditation, she has established herself as a notable figure in promoting the holistic well-being of India's youth.",
  },
  {
    name: 'Prof. Shilpa Mondkar',
    image: '/mentors/shilpa-mondkar.jpeg',
    description:
      "Prof. Shilpa Mondkar is a faculty member in the Department of Mechanical Engineering at Pillai University and serves as the Faculty In-charge of TAPAS, guiding the club's initiatives and promoting student well-being through meditation and holistic development.",
  },
]

export function MentorsSection() {
  return (
    <section
      id="mentors"
      aria-labelledby="mentors-heading"
      className="scroll-mt-8 py-16 sm:py-20"
    >
      <div className="mb-7 sm:mb-9">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0b78c8]">
          01 / Guidance &amp; support
        </p>
        <h2
          id="mentors-heading"
          className="mt-3 text-3xl font-medium tracking-[-0.04em] text-[#1f3a5f] sm:text-4xl"
          style={{ fontFamily: 'var(--font-heading), Georgia, serif' }}
        >
          Our Mentors
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {mentors.map((mentor) => (
          <article
            key={mentor.name}
            className="overflow-hidden rounded-[2rem] border border-[#d6ecff] bg-[#f0f8ff] p-5 sm:p-6"
          >
            <div className="grid gap-5 sm:grid-cols-[180px_minmax(0,1fr)] sm:items-start">
              <div className="overflow-hidden rounded-2xl border border-[#d6ecff] bg-white">
                <img
                  src={mentor.image}
                  alt={mentor.name}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>

              <div>
                <h3
                  className="text-2xl font-medium tracking-[-0.035em] text-[#1f3a5f]"
                  style={{ fontFamily: 'var(--font-heading), Georgia, serif' }}
                >
                  {mentor.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#4a6283]">
                  {mentor.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}