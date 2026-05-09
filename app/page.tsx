import { Counter, MapPanel, Timeline, NewsList } from '@/lib/components';
import { title, tagline, counters, regions, timelineEvents, newsItems } from '@/lib/data';

export default function Home() {
  return (
    <div className="container mx-auto p-4 space-y-8">
      <header className="text-center">
        <h1 className="text-4xl font-bold text-gray-900">{title}</h1>
        <p className="text-lg text-gray-600 mt-2">{tagline}</p>
      </header>

      <section>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Key Counters</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {counters.map((counter) => (
            <Counter key={counter.label} {...counter} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Map Overview</h2>
        <MapPanel regions={regions} />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Timeline</h2>
        <Timeline events={timelineEvents} />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">News Feed</h2>
        <NewsList items={newsItems} />
      </section>
    </div>
  );
}
// trying
// tweak
