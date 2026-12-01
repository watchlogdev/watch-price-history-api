// Price History of Any Watch – Node.js example (Node 18+, ES module)
// Usage: WATCHLOG_API_KEY=your-key node watch_history.mjs

const headers = { Authorization: `Bearer ${process.env.WATCHLOG_API_KEY}`, "Content-Type": "application/json" };

const params = new URLSearchParams({
  "watch_id": "126610LN",
  "marketplace": "com",
  "days": "90",
});
const response = await fetch(`https://www.watchlog.dev/api/v1/history?${params}`, { headers });
if (!response.ok) {
  console.error(`HTTP ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
