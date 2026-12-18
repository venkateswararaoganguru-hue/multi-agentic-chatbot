// UI-first demo logic. Pure functions are unit-tested; browser wiring is guarded.
function routeAgent(text) {
  const t = String(text || "").toLowerCase();
  if (/\b(today|latest|live|news|price|weather|now)\b/.test(t)) return "Live Data";
  if (/\b(search|document|policy|file|pdf|knowledge)\b/.test(t)) return "RAG Agent";
  if (/\b(book|send|create|update|tool|api|calendar|email)\b/.test(t)) return "MCP Tools";
  return "Router";
}
function mockReply(text) {
  const agent = routeAgent(text);
  return { agent, text: `[${agent}] Demo reply — the UI is ready. Connect the ${agent} backend next to answer for real.` };
}
if (typeof module !== "undefined") module.exports = { routeAgent, mockReply };
if (typeof document !== "undefined") {
  const box = document.getElementById("messages");
  const add = (who, text, cls) => {
    const div = document.createElement("div");
    div.className = "msg " + cls;
    const label = document.createElement("span"); label.className = "who"; label.textContent = who;
    div.append(label, document.createTextNode(text));
    box.append(div); box.scrollTop = box.scrollHeight;
  };
  add("Router", "Hi! This is the UI-first build. Ask anything — I will show which agent would handle it.", "bot");
  document.getElementById("composer").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("input");
    const text = input.value.trim();
    if (!text) return;
    add("You", text, "user"); input.value = "";
    const reply = mockReply(text);
    setTimeout(() => add(reply.agent, reply.text, "bot"), 350);
  });
}
