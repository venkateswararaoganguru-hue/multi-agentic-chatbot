# Multi-Agentic Chatbot

Idea: **Chatbot with RAG and MCPs, live data fetch.**
Direction: **UI first** — build the interface, then wire the agents behind it.

## Status: UI demo live

A dependency-free chat UI (`index.html` + `styles.css` + `app.js`) with an agent
sidebar (Router, RAG Agent, MCP Tools, Live Data) and mock replies that show
which agent would handle each question. Routing logic is unit-tested.

Run it: open `index.html` in a browser, or `python3 -m http.server` and visit localhost.
Test it: `node --test tests/app.test.js`

## Roadmap

1. ✅ UI first — chat interface, agent panel, routing demo
2. ⬜ Router agent — real intent classification behind the UI
3. ⬜ RAG agent — document ingestion, embeddings, cited answers
4. ⬜ MCP tools — connect external tools through Model Context Protocol
5. ⬜ Live data — fresh data fetch for time-sensitive questions

Built by [Venkateswararao Ganguru](https://github.com/venkateswararaoganguru-hue) — Senior AI/ML Engineer, Generative AI & Agentic AI.
