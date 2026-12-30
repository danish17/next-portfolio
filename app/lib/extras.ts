import type { IProject, ITalk } from "./types";

function project(title: string, url: string, image: string, date: string, description: string): IProject {
  return {
    title,
    excerpt: description,
    content: `<p>${description}</p>`,
    projectUrl: { projectLink: url },
    featuredImage: { node: { altText: title, sourceUrl: image, mediaItemUrl: image } },
    categories: { edges: [] },
    tags: { nodes: [] },
    link: url,
    date,
  };
}

export const extraProjects: IProject[] = [
  project(
    "Alesia",
    "https://getalesia.com",
    "/alesia/preview.png",
    "2026-12-30",
    "On-device AI firewall for data and agents. Redacts secrets and personal data on your device, and stops AI agents from reading sensitive files or running destructive commands."
  ),
  project(
    "ephtokens",
    "https://ephtokens.dev",
    "/projects/ephtokens.png",
    "2026-12-28",
    "Zero-leak API access for AI agents and MCP servers. Real secrets stay in your OS Keychain while agents get short-lived, scoped tokens enforced by a local loopback proxy."
  ),
  project(
    "noonchai",
    "https://noonchai.org",
    "/projects/noonchai.jpg",
    "2026-12-29",
    "Where is your Koshur from? Speak two lines of Koshur and see which part of Kashmir your voice sounds like, turned into a shareable postcard."
  ),
];

const meetupUrl =
  "https://www.meetup.com/saarbrucken-artificial-intelligence-community/events/316301091/";

export const extraTalks: ITalk[] = [
  {
    title: "Vibe Product Engineering",
    content: `<p>What does it take to build a "product" with AI? Demand, taste, reliability and getting a stranger to care.</p><p><a href="/talks/vibe-product-engineering.pdf" target="_blank">View slides (PDF)</a></p>`,
    eventDetails: { eventDetails: meetupUrl },
    featuredImage: {
      node: {
        altText: "Vibe Product Engineering title slide",
        sourceUrl: "/talks/vibe-product-engineering.jpg",
        mediaItemUrl: "/talks/vibe-product-engineering.jpg",
      },
    },
    link: meetupUrl,
    date: "2026-12-08T18:00:00",
  },
];
