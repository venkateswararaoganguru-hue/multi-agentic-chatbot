const test = require("node:test");
const assert = require("node:assert");
const { routeAgent, mockReply } = require("../app.js");
test("live questions route to Live Data", () => assert.equal(routeAgent("What is the latest news today?"), "Live Data"));
test("document questions route to RAG Agent", () => assert.equal(routeAgent("Search the policy document"), "RAG Agent"));
test("action requests route to MCP Tools", () => assert.equal(routeAgent("Book a calendar event"), "MCP Tools"));
test("general questions stay with Router", () => assert.equal(routeAgent("Hello there"), "Router"));
test("mock reply names its agent", () => assert.match(mockReply("latest price").text, /Live Data/));
