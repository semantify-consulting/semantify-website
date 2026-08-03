import type { MetadataRoute } from "next";

const BASE_URL = "https://semantify.co";

// Named AI crawlers. The "*" rule below already allows everything; the explicit
// entries signal intent for bots that only honour their own user-agent token,
// and make the AI-friendly posture visible to auditors.
const AI_USER_AGENTS = [
  "GPTBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...AI_USER_AGENTS.map((userAgent) => ({ userAgent, allow: "/" })),
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
