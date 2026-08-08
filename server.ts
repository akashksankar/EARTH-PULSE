import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import {
  MOCK_COUNTRIES,
  MOCK_EVENTS,
  MOCK_NEWS,
  MOCK_RESEARCH,
  MOCK_COMMUNITY_POSTS,
  MOCK_OBSERVATIONS,
  MOCK_ALERTS,
  TRENDING_HASHTAGS,
} from "./src/data/mockData";
import { CommunityPost, Observation } from "./src/types";

// In-memory persistent stores for active user interactions during session
let communityPostsState = [...MOCK_COMMUNITY_POSTS];
let observationsState = [...MOCK_OBSERVATIONS];

// Initialize Gemini Client server-side
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Countries
  app.get("/api/countries", (_req, res) => {
    res.json(MOCK_COUNTRIES);
  });

  app.get("/api/countries/:code", (req, res) => {
    const code = req.params.code.toUpperCase();
    const country = MOCK_COUNTRIES.find((c) => c.code === code);
    if (!country) {
      res.status(404).json({ error: "Country not found" });
      return;
    }
    res.json(country);
  });

  // Events
  app.get("/api/events", (_req, res) => {
    res.json(MOCK_EVENTS);
  });

  // News
  app.get("/api/news", (req, res) => {
    const category = req.query.category as string;
    let news = MOCK_NEWS;
    if (category) {
      news = news.filter((n) => n.category.toLowerCase() === category.toLowerCase());
    }
    res.json(news);
  });

  app.get("/api/news/:id", (req, res) => {
    const article = MOCK_NEWS.find((n) => n.id === req.params.id);
    if (!article) {
      res.status(404).json({ error: "Article not found" });
      return;
    }
    res.json(article);
  });

  // Research
  app.get("/api/research", (_req, res) => {
    res.json(MOCK_RESEARCH);
  });

  // Community Feed
  app.get("/api/community/feed", (_req, res) => {
    res.json(communityPostsState);
  });

  app.post("/api/community/posts", (req, res) => {
    const { content, author, location, category, imageUrl, researchRefTitle } = req.body;
    if (!content) {
      res.status(400).json({ error: "Content is required" });
      return;
    }
    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      author: author || {
        name: "Eco Member",
        handle: "eco_member",
        role: "student",
        verified: false,
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80",
      },
      content,
      createdAt: new Date().toISOString(),
      location,
      category,
      imageUrl,
      researchRefTitle,
      likesCount: 0,
      commentsCount: 0,
      repostsCount: 0,
    };
    communityPostsState.unshift(newPost);
    res.status(201).json(newPost);
  });

  // Observations
  app.get("/api/observations", (_req, res) => {
    res.json(observationsState);
  });

  app.post("/api/observations", (req, res) => {
    const { title, category, location, date, description, imageUrls, reporter } = req.body;
    if (!title || !description || !location) {
      res.status(400).json({ error: "Title, description, and location are required" });
      return;
    }
    const newObservation: Observation = {
      id: `obs-${Date.now()}`,
      title,
      category: category || "Other",
      location,
      date: date || new Date().toISOString().split("T")[0],
      description,
      imageUrls: imageUrls || ["https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80"],
      status: "SUBMITTED",
      reporter: reporter || {
        name: "Citizen Observer",
        role: "activist",
        handle: "citizen_observer",
      },
    };
    observationsState.unshift(newObservation);
    res.status(201).json(newObservation);
  });

  // Alerts
  app.get("/api/alerts", (_req, res) => {
    res.json(MOCK_ALERTS);
  });

  // Trending
  app.get("/api/trending", (_req, res) => {
    res.json(TRENDING_HASHTAGS);
  });

  // Global Search
  app.get("/api/search", (req, res) => {
    const q = (req.query.q as string || "").toLowerCase().trim();
    if (!q) {
      res.json({
        countries: [],
        news: [],
        research: [],
        events: [],
        community: [],
        observations: [],
      });
      return;
    }

    const filteredCountries = MOCK_COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.officialName.toLowerCase().includes(q) ||
        c.overview.toLowerCase().includes(q) ||
        c.keyRegions.some((r) => r.name.toLowerCase().includes(q))
    );

    const filteredNews = MOCK_NEWS.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.excerpt.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q) ||
        n.tags.some((t) => t.toLowerCase().includes(q))
    );

    const filteredResearch = MOCK_RESEARCH.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.abstract.toLowerCase().includes(q) ||
        r.keywords.some((k) => k.toLowerCase().includes(q)) ||
        r.authors.some((a) => a.toLowerCase().includes(q))
    );

    const filteredEvents = MOCK_EVENTS.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.location.countryName.toLowerCase().includes(q)
    );

    const filteredCommunity = communityPostsState.filter(
      (p) => p.content.toLowerCase().includes(q) || p.author.name.toLowerCase().includes(q)
    );

    const filteredObservations = observationsState.filter(
      (o) =>
        o.title.toLowerCase().includes(q) ||
        o.description.toLowerCase().includes(q) ||
        o.category.toLowerCase().includes(q)
    );

    res.json({
      countries: filteredCountries,
      news: filteredNews,
      research: filteredResearch,
      events: filteredEvents,
      community: filteredCommunity,
      observations: filteredObservations,
    });
  });

  // ASK EARTH AI Assistant endpoint (Server-side Gemini Integration)
  app.post("/api/ask-earth", async (req, res) => {
    try {
      const { query } = req.body;
      if (!query) {
        res.status(400).json({ error: "Query parameter is required" });
        return;
      }

      // Build context from platform data
      const systemContext = `You are "ASK EARTH", the intelligent AI environmental assistant embedded inside the EARTH//PULSE global environmental platform.
Your purpose is to answer user questions about geography, environmental trends, air quality, rainfall, deforestation, ocean health, climate science, and community observations accurately and scientifically.

Here is the current platform telemetry and database state:
1. Countries Monitored:
${MOCK_COUNTRIES.map(
  (c) =>
    `- ${c.name} (${c.code}): AQI ${c.metrics.aqi} (${c.metrics.aqiStatus}), Temp ${c.metrics.temperatureC}°C, Rainfall ${c.metrics.rainfallMm}mm, Forest Cover ${c.metrics.forestCoverPct}%, CO2 ${c.metrics.co2Ppm}ppm. Overview: ${c.overview}`
).join("\n")}

2. Active Environmental Events:
${MOCK_EVENTS.map(
  (e) => `- [${e.severity.toUpperCase()}] ${e.title} at ${e.location.countryName} (${e.location.stateProvince || e.location.city}). Details: ${e.description}`
).join("\n")}

3. Latest Published Research:
${MOCK_RESEARCH.map(
  (r) => `- "${r.title}" by ${r.authors.join(", ")} (${r.institution}). Region: ${r.geographicRegion}. Abstract: ${r.abstract}`
).join("\n")}

4. Latest News Stories:
${MOCK_NEWS.map(
  (n) => `- "${n.title}" (${n.category}, Source: ${n.source}): ${n.excerpt}`
).join("\n")}

Instructions for responding:
- Provide clear, scientific, precise, and objective responses.
- Ground your answers directly in the provided environmental telemetry and research where applicable.
- If referencing specific data (e.g. Kozhikode rainfall, Mauna Loa CO2, Wayanad landslide research), clearly state the source.
- Do NOT fabricate fake real-time numbers or pretend to have unverified data.
- Structure your response using markdown with concise paragraphs and bullet points where appropriate.
- Include a "Sources" list at the end referencing relevant research papers or environmental data sources when applicable.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: query,
        config: {
          systemInstruction: systemContext,
          temperature: 0.7,
        },
      });

      const text = response.text || "I was unable to retrieve a response at this time.";

      // Extract sources
      const sources = [];
      if (text.toLowerCase().includes("menon") || text.toLowerCase().includes("wayanad") || text.toLowerCase().includes("landslide")) {
        sources.push({
          title: "Hydrological Modeling of Extreme Monsoon Landslides (Menon et al., 2026)",
          type: "Research Paper",
        });
      }
      if (text.toLowerCase().includes("co2") || text.toLowerCase().includes("mauna loa")) {
        sources.push({
          title: "Global Carbon Observatory Q3 2026 Telemetry Report",
          type: "Verified Data",
        });
      }
      if (text.toLowerCase().includes("kerala") || text.toLowerCase().includes("kozhikode")) {
        sources.push({
          title: "India Meteorological Department (IMD) Sensor Network",
          type: "Official Source",
        });
      }

      res.json({
        answer: text,
        sources,
        timestamp: new Date().toISOString(),
      });
    } catch (err: any) {
      console.error("Ask Earth API Error:", err);
      res.status(500).json({
        error: "Failed to generate AI response",
        details: err?.message || "Internal server error",
      });
    }
  });

  // Serve static assets in production or Vite middleware in dev
  if (process.env.NODE_ENV === "production") {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`EARTH//PULSE Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
