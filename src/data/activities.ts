export type Activity = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  note: string;
};

export const activities: Activity[] = [
  {
    slug: "bird-walks",
    title: "Bird Walks",
    shortDescription:
      "Guided walks that slow you down and open up the living world around you.",
    description:
      "Our bird walks bring people together in parks, wetlands, and neighbourhood green spaces to observe birds in their natural habitats. Whether you are noticing your first sunbird or tracking seasonal visitors, each walk is a chance to learn, share, and see familiar places with new eyes.",
    note: "Parks, wetlands & neighbourhood green spaces",
  },
  {
    slug: "nature-walks",
    title: "Nature Walks",
    shortDescription:
      "Explorations that go beyond birds to the wider web of life.",
    description:
      "Nature walks invite the community to notice the landscapes birds depend on — trees, water, insects, and the quiet relationships that hold an ecosystem together. They are an easy, welcoming way to spend time outdoors and build a deeper connection with the natural world.",
    note: "Habitats, trees, water & the web of life",
  },
  {
    slug: "bird-counts-surveys",
    title: "Bird Counts & Surveys",
    shortDescription:
      "Collective observations that help document local birdlife over time.",
    description:
      "Bird counts and surveys bring structure to curiosity. By observing and recording birds together, participants contribute to a growing understanding of local biodiversity and the habitats that support it.",
    note: "Observation, records & local biodiversity",
  },
  {
    slug: "citizen-science",
    title: "Citizen Science",
    shortDescription:
      "Everyday observations that add up to meaningful knowledge.",
    description:
      "Citizen science makes room for everyone to participate in nature learning. Through mindful observation and shared records, community members can help build awareness of the birds and ecosystems around Chennai.",
    note: "Shared learning, open to everyone",
  },
  {
    slug: "awareness-programmes",
    title: "Awareness Programmes",
    shortDescription:
      "Conversations and sessions that inspire care for the natural world.",
    description:
      "We create spaces for learning — for students, families, and curious minds of all ages. Our awareness programmes encourage people to look closer, ask questions, and understand why everyday habitats matter.",
    note: "For students, families & curious minds",
  },
  {
    slug: "conservation-initiatives",
    title: "Conservation Initiatives",
    shortDescription:
      "Small, sincere actions rooted in respect for nature.",
    description:
      "Birding with purpose means caring for the places birds call home. Through community-led conservation and habitat-minded activities, we encourage responsible action that supports biodiversity and keeps local ecosystems healthy.",
    note: "Care for the places birds call home",
  },
  {
    slug: "photography-educational-sessions",
    title: "Photography & Educational Sessions",
    shortDescription:
      "Learning to observe, document, and tell nature's stories with care.",
    description:
      "Photography and educational sessions help participants observe more patiently and document what they see responsibly. The focus is not just on the image, but on understanding the life and habitat behind it.",
    note: "Observe patiently, document responsibly",
  },
];
