export const title = "Vibe Mill - Cruise Ship Virus Tracker";
export const tagline = "Tracking the MV Hondius outbreak and repatriation of Britons";

export interface Counter {
  label: string;
  value: number | string;
  sublabel?: string;
}

export interface Region {
  name: string;
  status: "active" | "monitoring" | "resolved" | "unknown";
  value?: number;
}

export interface TimelineEvent {
  date: string; // ISO
  title: string;
  description: string;
}

export interface NewsItem {
  source: string;
  headline: string;
  url: string;
  publishedAt: string; // ISO
}

export const counters: Counter[] = [
  { label: "Britons on board", value: 200, sublabel: "estimated" },
  { label: "Confirmed cases", value: 5, sublabel: "on ship" },
  { label: "Repatriated to UK", value: 0, sublabel: "in progress" },
  { label: "Hospitalized", value: 5, sublabel: "UK isolation" },
  { label: "Ship status", value: "Docking", sublabel: "Canary Islands" },
];

export const regions: Region[] = [
  { name: "Canary Islands", status: "active", value: 1 },
  { name: "United Kingdom", status: "monitoring", value: 0 },
  { name: "Spain", status: "monitoring", value: 0 },
  { name: "Netherlands", status: "monitoring", value: 0 },
  { name: "Portugal", status: "monitoring", value: 0 },
  { name: "International Waters", status: "resolved", value: 0 },
];

export const timelineEvents: TimelineEvent[] = [
  { date: "2025-03-10T08:00:00Z", title: "MV Hondius departs", description: "Cruise ship departs from Southampton with 200 Britons." },
  { date: "2025-03-14T14:00:00Z", title: "Outbreak detected", description: "Several passengers report symptoms; tests confirm virus." },
  { date: "2025-03-15T10:00:00Z", title: "UK government notified", description: "Foreign Office begins repatriation planning." },
  { date: "2025-03-16T12:00:00Z", title: "Britons flown to UK", description: "Chartered flights bring affected passengers to UK hospitals." },
  { date: "2025-03-17T08:00:00Z", title: "Ship to dock in Canaries", description: "MV Hondius expected to dock in Canary Islands for quarantine." },
  { date: "2025-03-18T09:00:00Z", title: "Isolation begins", description: "Passengers begin 14-day isolation at designated hospitals." },
];

export const newsItems: NewsItem[] = [
  {
    source: "BBC News",
    headline: "Britons on virus-hit cruise ship to isolate at hospital after being flown to UK",
    url: "https://www.bbc.com/news/articles/c2029r42w8wo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2025-03-16T14:00:00Z",
  },
  {
    source: "BBC News",
    headline: "MV Hondius expected to dock in Canary Islands this weekend",
    url: "https://www.bbc.com/news/articles/c2029r42w8wo?at_medium=RSS&at_campaign=rss",
    publishedAt: "2025-03-16T14:00:00Z",
  },
  {
    source: "Reuters",
    headline: "UK repatriates 200 citizens from virus-stricken cruise ship",
    url: "https://www.reuters.com/article/example",
    publishedAt: "2025-03-16T15:00:00Z",
  },
  {
    source: "The Guardian",
    headline: "Cruise ship passengers flown to UK for isolation after virus outbreak",
    url: "https://www.theguardian.com/example",
    publishedAt: "2025-03-16T16:00:00Z",
  },
];
// trying
// works
