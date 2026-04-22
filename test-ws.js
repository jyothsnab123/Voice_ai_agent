import WebSocket from "ws";

const ws = new WebSocket("ws://127.0.0.1:3000");

ws.on("open", () => {
  console.log("✅ Connected to agent");
  ws.send("Book an appointment");
});

ws.on("message", (msg) => {
  console.log("🤖 Agent:", msg.toString());
});

ws.on("error", (err) => {
  console.error("❌ WebSocket error:", err.message);
});
