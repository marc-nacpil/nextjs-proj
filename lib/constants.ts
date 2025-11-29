export type EventItem = {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};

export const events: EventItem[] = [
  {
    image: "/images/event1.png",
    title: "TechCrunch Disrupt 2024",
    slug: "techcrunch-disrupt-2024",
    location: "San Francisco, CA",
    date: "2024-10-01",
    time: "09:00",
  },
  {
    image: "/images/event2.png",
    title: "React Conference 2024",
    slug: "react-conference-2024",
    location: "Austin, TX",
    date: "2024-10-15",
    time: "10:00",
  },
  {
    image: "/images/event3.png",
    title: "Node.js Summit",
    slug: "nodejs-summit-2024",
    location: "New York, NY",
    date: "2024-11-05",
    time: "14:00",
  },
  {
    image: "/images/event4.png",
    title: "Web3 Hackathon",
    slug: "web3-hackathon-2024",
    location: "Berkeley, CA",
    date: "2024-11-20",
    time: "08:00",
  },
  {
    image: "/images/event5.png",
    title: "AI Summit 2024",
    slug: "ai-summit-2024",
    location: "Boston, MA",
    date: "2024-12-01",
    time: "11:00",
  },
  {
    image: "/images/event6.png",
    title: "CS Summit 2024",
    slug: "aCSi-summit-2024",
    location: "Angeles, MA",
    date: "2025-12-01",
    time: "04:00",
  },
];
