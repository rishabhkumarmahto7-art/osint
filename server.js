import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors()); // allows requests from your frontend

// Universal proxy endpoint
app.get("/api/:type", async (req, res) => {
  try {
    const { type } = req.params; // e.g., search_phone, search_aadhaar, etc.
    const queryKey = Object.keys(req.query)[0];
    const queryValue = req.query[queryKey];
    if (!type || !queryKey || !queryValue)
      return res.status(400).json({ error: "Missing parameters" });

    const targetUrl = `https://veerulookup.onrender.com/${type}?${queryKey}=${queryValue}`;
    const response = await fetch(targetUrl);
    const data = await response.json();

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch from veerulookup API" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Proxy server running on port ${PORT}`));