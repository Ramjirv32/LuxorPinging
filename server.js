import fetch from "node-fetch"; 

const URL = "https://www.luxorholidayhomestays.com/rooms";

async function pingSite() {
  try {
    const res = await fetch(URL);
    console.log(`[${new Date().toLocaleString()}] Status: ${res.status}`);
  } catch (err) {
    console.error(`[${new Date().toLocaleString()}] Error: ${err.message}`);
  }
}


pingSite();


setInterval(pingSite, 300000);
