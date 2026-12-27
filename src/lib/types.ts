export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  status: string;
  date?: string;
  order: number;
  featured: boolean;
  cover: string;
  coverAlt: string;
  tags: string[];
  demo: string | null;
  demoNote?: string;
  github: string | null;
  takeaway: string;
  evaluation?: string;
  teardown?: string;
  body: string;
};

export type Teardown = {
  slug: string;
  title: string;
  product: string;
  category: string;
  date: string;
  order: number;
  featured: boolean;
  summary: string;
  problem: string;
  insight: string;
  evidence: string;
  cover: string;
  coverAlt: string;
  body: string;
};

export type Chart = {
  title: string;
  max: number;
  n: string;
  bars: { label: string; value: number; before?: number }[];
};

export type Evaluation = {
  slug: string;
  title: string;
  product: string;
  status: "Completed" | "Ongoing" | "Proposed" | "Learning exercise";
  type: string;
  date?: string;
  order: number;
  featured: boolean;
  summary: string;
  objective: string;
  method: string;
  finding: string;
  metrics: { label: string; value: string }[];
  chart?: Chart;
  links: { label: string; href: string }[];
  project?: string;
  body: string;
};
