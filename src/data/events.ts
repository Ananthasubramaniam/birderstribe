export type EventItem = {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  meetingPoint: string;
  description: string;
  registrationUrl?: string;
  status: "upcoming" | "past";
};

export const events: EventItem[] = [
  {
    id: "sample-wetland-walk",
    title: "Community Bird Walk (Sample Listing)",
    date: "Date to be announced",
    time: "Morning (to be announced)",
    location: "Chennai, Tamil Nadu",
    meetingPoint: "Shared with registered participants",
    description:
      "A gentle, beginner-friendly walk focused on observing local birds and understanding the habitats they depend on. This is a sample layout — replace with confirmed BirdersTribe event details before publishing.",
    registrationUrl: "https://www.instagram.com/birderstribe/",
    status: "upcoming",
  },
];
