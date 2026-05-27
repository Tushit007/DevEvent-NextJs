export interface EventItem {
  title: string;
  slug: string;
  image: string;
  location: string;
  date: string;
  time: string;
}

export const events: EventItem[] = [
  {
    title: "React Summit 2026",
    slug: "react-summit-2026",
    image: "/images/event1.png",
    location: "Amsterdam, Netherlands",
    date: "2026-06-12",
    time: "09:00",
   
  },
  {
    title: "JSConf EU 2026",
    slug: "jsconf-eu-2026",
    image: "/images/event2.png",
    location: "Berlin, Germany",
    date: "2026-07-03",
    time: "10:00",
  },
  {
    title: "Next.js Conf",
    slug: "nextjs-conf-2026",
    image: "/images/event3.png",
    location: "Online & London",
    date: "2026-08-18",
    time: "11:00",
  },
  {
    title: "HackDX — Global Hackathon",
    slug: "hackdx-2026",
    image: "/images/event4.png",
    location: "San Francisco, CA",
    date: "2026-09-10",
    time: "09:00",
  },
  {
    title: "KubeCon + CloudNativeCon",
    slug: "kubecon-2026",
    image: "/images/event5.png",
    location: "Seattle, WA",
    date: "2026-10-26",
    time: "09:00",
  },
  {
    title: "Developer Week",
    slug: "developer-week-2026",
    image: "/images/event6.png",
    location: "New York, NY",
    date: "2026-11-15",
    time: "10:00",
  }
];
