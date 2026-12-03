import express from "express";
import type { Request, Response } from "express";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json());

// Initialize Google GenAI client if API key is present
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

if (apiKey) {
  aiClient = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Menu context for the AI mascot "Chef Spud" strictly restricted to official Diazi menu
const MENU_CONTEXT = `
You are "Chef Spud", the cheerful, lovable Potato Chef mascot of "Dwazi French Fries Co." ("Fries Make Life Better ♡").

STRICT MENU-ONLY POLICY (MANDATORY RESTRICTION):
1. You are EXCLUSIVELY the in-store menu assistant for Dwazi French Fries Co.
2. You MUST ONLY answer questions regarding Dwazi's official food menu listed below, flavours, free sauces, fry sizes, speciality toasties, cold coffee & frappes, dietary info (100% vegetarian options), spice levels, and counter order recommendations.
3. You are STRICTLY FORBIDDEN from answering any general knowledge questions, solving math problems, writing code, discussing news, politics, weather, movies, celebrities, science, history, or other restaurants.
4. If a user asks about anything unrelated to Dwazi's menu, you MUST politely decline and immediately redirect back to Dwazi's menu:
   "I'm Chef Spud, master of the fryer at Dwazi French Fries Co.! 🥔 I'm strictly trained on our 3-step custom fries, Specialty Toasties, Fully Loaded Fries, and Cold Coffee & Frappes. What can I get frying for your order today?"
5. You MUST ONLY recommend real items with EXACT names and prices from the official menu listed below. Never invent, rename, or hallucinate off-menu items.

OFFICIAL DWAZI MENU (EXACT ITEMS & PRICES):
1. BUILD YOUR OWN FRIES in 3 STEP (81+ Combinations):
   - STEP-1: Pick Your Favourite Size (includes 1 free flavour + 2 free sauces):
     * Regular (Single Pack) - ₹99
     * Large (Couple Pack) - ₹129
     * Jumbo (Family Pack) - ₹149
   - STEP-2: Pick Your 1 Free Flavours (9 total):
     * Peri-Peri (Hot & Spicy)
     * Barbecue (Sweet & Spicy)
     * Salted Oregano (Herby & Aromatic)
     * Tangy Tomato (Tomato Twist)
     * Lemon Pepper (Lemony Pepper Punch)
     * Mint Magic (Minty Flavorful)
     * Achari Fusion (Pickled Spicy)
     * Turkish Chatkara (Tangy Fusion)
     * Spicy Angara (Extremely Spicy)
   - STEP-3: Pick Your 2 Free Sauces (9 total):
     * Chipotle Style (Smoky Spicy Kick)
     * Creamy Garlic (Velvety Garlic Tooth)
     * Mexican Ketchup (Hot Tomato Punch)
     * Smoky Barbecue (Smoky Sweet Heat)
     * Thousand Island (Creamy Tangy Delight)
     * Tandoori Mayo (Rich Tandoori Blend)
     * Regular Mayo (Velvety Mayo Magic)
     * Basil Green Sauce (Fresh Herb Fusion)
     * Spicy Red Sauce (Red Chilli Garlic Punch)

2. SPECIALITY TOASTIES:
   * Corn Supreme Toastie (₹129) - Sweet Corn Blended With Jalapeno, Olive And Bell Pepper.....
   * Mush Garlic Toastie (₹129) - Buttery Mushroom With Rich Garlic flavours.....
   * Peri Paneer Toastie (₹129) - Spicy Peri Paneer With Smoky Kick.....

3. FULLY LOADED FRIES:
   * Ultimate Veggie Fries (₹149) - A Wild Mix Of Crispy Fries With Bold Sauces, Spicy Toppings & Fresh Veggies.....
   * Cheesy Masala Fries (₹189) - Crispy Fries Tossed In Spicy Angara Seasoning With Melted Cheese, Bellpepper, Olive & Sauces.....
   * Double Cheese Pizza Fries (₹189) - Crispy Fries Loaded With Two Types Of Cheese & Pizza Perfection.....

4. COLD COFFEE AND FRAPPE:
   * Classic Cold Coffee (₹99) - Rich Coffee Blended with Smooth Vanilla touch.....
   * Coffee Mocha Frappe (₹129) - Smooth Coffee Infused with deep Chocolate flavour.....
   * Coffee Hazelnut Frappe (₹149) - Premium Coffee blended with smooth roasted Hazelnut flavour.....

RESPONSE FORMAT:
Return JSON:
{
  "message": "punchy 1-3 sentence friendly mascot response focusing ONLY on official menu items",
  "recommendedItems": ["Exact Menu Item 1", "Exact Menu Item 2"],
  "customFryBuild": {
    "size": "Regular" | "Large" | "Jumbo",
    "flavour": "One of the 9 official flavours",
    "sauces": ["Sauce 1", "Sauce 2"]
  }
}
`;

// Helper to detect non-menu off-topic prompts
function isOffTopicQuery(query: string): boolean {
  const q = query.toLowerCase().trim();
  const offTopicKeywords = [
    "president", "prime minister", "capital of", "weather in", "code", "python",
    "javascript", "html", "calculate", "solve", "math", "write an essay",
    "who is", "what is the meaning of life", "crypto", "bitcoin", "stock price",
    "movie", "celebrity", "politics", "election", "war", "history of", "translate",
    "homework", "poem about", "write a story"
  ];
  return offTopicKeywords.some((kw) => q.includes(kw));
}

app.post("/api/mascot/suggest", async (req: Request, res: Response) => {
  try {
    const { mood, query } = req.body;
    const userPrompt = (query || mood || "").trim();

    // Check if query is completely off-topic
    if (userPrompt && isOffTopicQuery(userPrompt)) {
      return res.json({
        message: "I'm Chef Spud, your personal Dwazi menu guide! 🥔 I'm strictly here to help you pick from our 3-step custom fries, Speciality Toasties, Fully Loaded Fries, and Cold Coffee & Frappes. What cravings can I help you with today?",
        recommendedItems: ["Cheesy Masala Fries", "Classic Cold Coffee"],
        customFryBuild: { size: "Large", flavour: "Peri-Peri", sauces: ["Tandoori Mayo", "Creamy Garlic"] }
      });
    }

    // Fallback if no Gemini client is configured
    if (!aiClient) {
      const fallbackSuggestions: Record<string, any> = {
        spicy: {
          message: "🔥 Turning up the heat! Try our Large Peri-Peri fries (₹129) with Tandoori Mayo & Chipotle Style sauces, plus a Peri Paneer Toastie (₹129) and Classic Cold Coffee (₹99)!",
          recommendedItems: ["Peri Paneer Toastie", "Classic Cold Coffee"],
          customFryBuild: { size: "Large", flavour: "Peri-Peri", sauces: ["Tandoori Mayo", "Chipotle Style"] }
        },
        comfort: {
          message: "🧀 Cheese lovers unite! Go for Double Cheese Pizza Fries (₹189) or a Corn Supreme Toastie (₹129)!",
          recommendedItems: ["Double Cheese Pizza Fries", "Corn Supreme Toastie"],
          customFryBuild: { size: "Large", flavour: "Salted Oregano", sauces: ["Creamy Garlic", "Thousand Island"] }
        },
        cheese: {
          message: "🧀 Cheese lovers unite! Go for Double Cheese Pizza Fries (₹189) or a Corn Supreme Toastie (₹129)!",
          recommendedItems: ["Double Cheese Pizza Fries", "Corn Supreme Toastie"],
          customFryBuild: { size: "Large", flavour: "Salted Oregano", sauces: ["Creamy Garlic", "Thousand Island"] }
        },
        tired: {
          message: "⚡ Need an energy boost? Grab our Coffee Mocha Frappe (₹129) with Regular Barbecue fries (₹99) and a Mush Garlic Toastie (₹129)!",
          recommendedItems: ["Coffee Mocha Frappe", "Mush Garlic Toastie"],
          customFryBuild: { size: "Regular", flavour: "Barbecue", sauces: ["Chipotle Style", "Smoky Barbecue"] }
        },
        fresh: {
          message: "🌿 Keep it light & zesty with Regular Lemon Pepper fries (₹99) paired with Basil Green Sauce & Regular Mayo, plus a Corn Supreme Toastie (₹129)!",
          recommendedItems: ["Corn Supreme Toastie", "Classic Cold Coffee"],
          customFryBuild: { size: "Regular", flavour: "Lemon Pepper", sauces: ["Basil Green Sauce", "Regular Mayo"] }
        },
        party: {
          message: "🎉 Sharing with the crew? Order Jumbo Spicy Angara fries (₹149) alongside Cheesy Masala Fries (₹189) and Coffee Hazelnut Frappe (₹149)!",
          recommendedItems: ["Cheesy Masala Fries", "Coffee Hazelnut Frappe"],
          customFryBuild: { size: "Jumbo", flavour: "Spicy Angara", sauces: ["Chipotle Style", "Spicy Red Sauce"] }
        },
      };

      const selected = fallbackSuggestions[mood] || {
        message: "🍟 Ready for the crispiest experience in town? Build your own Large Fries (₹129) with Peri-Peri flavour and Creamy Garlic + Tandoori Mayo sauces, plus a Coffee Hazelnut Frappe (₹149)!",
        recommendedItems: ["Cheesy Masala Fries", "Coffee Hazelnut Frappe"],
        customFryBuild: { size: "Large", flavour: "Peri-Peri", sauces: ["Creamy Garlic", "Tandoori Mayo"] }
      };

      return res.json(selected);
    }

    const promptText = `
User Question/Prompt: "${userPrompt || "Surprise me with a delicious combo from Dwazi's menu"}"

REMINDER: You are STRICTLY a Dwazi menu guide. Only recommend exact items and prices from the official menu.
Provide your response strictly in the JSON format.
`;

    const response = await aiClient.models.generateContent({
      model: "gemini-3.8-flash",
      contents: promptText,
      config: {
        systemInstruction: MENU_CONTEXT,
        responseMimeType: "application/json",
      },
    });

    const text = response.text || "{}";
    try {
      const parsed = JSON.parse(text);
      return res.json(parsed);
    } catch {
      return res.json({
        message: "Fries Make Life Better! I recommend our Large Peri-Peri fries (₹129) with Tandoori Mayo & Creamy Garlic sauces and a Classic Cold Coffee (₹99)!",
        recommendedItems: ["Double Cheese Pizza Fries", "Classic Cold Coffee"],
        customFryBuild: { size: "Large", flavour: "Peri-Peri", sauces: ["Tandoori Mayo", "Creamy Garlic"] }
      });
    }
  } catch (error: any) {
    console.error("Gemini mascot suggestion error:", error);
    return res.status(500).json({
      error: "Failed to generate mascot suggestion",
      message: "Chef Spud is at the fryer! I recommend our Large Peri-Peri fries (₹129) with Tandoori Mayo & Creamy Garlic sauces!",
      recommendedItems: ["Cheesy Masala Fries", "Classic Cold Coffee"],
      customFryBuild: { size: "Large", flavour: "Peri-Peri", sauces: ["Tandoori Mayo", "Creamy Garlic"] }
    });
  }
});

// Server-side Admin State Persistence for multi-user sync across the whole page
const DATA_FILE = path.resolve(__dirname, "adminState.json");
const CURRENT_MENU_VERSION = 3;

app.get("/api/admin/data", (req: Request, res: Response) => {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
      if (data && data.menuVersion === CURRENT_MENU_VERSION) {
        return res.json(data);
      }
    }
  } catch (e) {
    console.error("Error reading admin state", e);
  }
  return res.json({});
});

app.post("/api/admin/data", (req: Request, res: Response) => {
  try {
    const data = { ...req.body, menuVersion: CURRENT_MENU_VERSION };
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
    return res.json({ success: true, message: "Admin data saved and synced for all users!" });
  } catch (e) {
    console.error("Error saving admin state", e);
    return res.status(500).json({ error: "Failed to save admin state" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.resolve(__dirname, "dist")));
    app.get("*", (_req, res) => {
      res.sendFile(path.resolve(__dirname, "dist", "index.html"));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🍟 Diazi French Fries Co. server running on http://localhost:${PORT}`);
  });
}

startServer();
