import fetch from "node-fetch";

const URL = "https://www.luxorholidayhomestays.com/rooms";

export default async function handler(req, res) {
  try {
    const response = await fetch(URL);
    console.log(`[${new Date().toLocaleString()}] Status: ${response.status}`);
    res.status(200).json({ status: response.status });
  } catch (err) {
    console.error(`[${new Date().toLocaleString()}] Error: ${err.message}`);
    res.status(500).json({ error: err.message });
  }
}
