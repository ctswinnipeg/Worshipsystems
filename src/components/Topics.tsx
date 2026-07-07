import { TOPICS } from "../data/siteConfig";

export default function Topics() {
  return (
    <section
      id="topics"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-white via-blue-50/50 to-white overflow-hidden"
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-sky-100/50 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100/40 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full mb-4">
            What You'll Learn
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blue-950 mb-4">
            Conference <span className="text-blue-600">Topics</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            From audio and video to lighting and leadership, our sessions cover
            every aspect of worship technology.
          </p>
        </div>

        {/* Topic Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOPICS.map((topic, i) => (
            <div
              key={i}
              className="group bg-white rounded-2xl p-7 shadow-sm border border-blue-100/60 hover:shadow-xl hover:shadow-blue-100/50 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-4xl mb-4">{topic.icon}</div>
              <h3 className="text-xl font-bold text-blue-950 mb-3 group-hover:text-blue-600 transition-colors">
                {topic.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {topic.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
