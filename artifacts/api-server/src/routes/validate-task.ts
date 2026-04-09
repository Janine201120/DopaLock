import { Router, type IRouter } from "express";
import OpenAI from "openai";

const router: IRouter = Router();

const openai = new OpenAI({
  baseURL: process.env["AI_INTEGRATIONS_OPENAI_BASE_URL"],
  apiKey: process.env["AI_INTEGRATIONS_OPENAI_API_KEY"] || "placeholder",
});

router.post("/validate-task", async (req, res) => {
  const { imageBase64, mimeType, taskTitle } = req.body as {
    imageBase64?: string;
    mimeType?: string;
    taskTitle?: string;
  };

  if (!imageBase64 || !taskTitle) {
    return res.status(400).json({ valid: false, reason: "Missing image or task title." });
  }

  const imgMime = (mimeType as "image/jpeg" | "image/png" | "image/webp" | "image/gif") || "image/jpeg";

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      max_completion_tokens: 200,
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `You are a task completion validator for a productivity app called FocusLock.

The user must take a photo to prove they completed a task.

Task: "${taskTitle}"

Look at the photo and decide: does this image provide reasonable evidence that the user completed the task?

Be flexible but not naive:
- Accept photos that plausibly show the task was done (e.g. a made bed, a plate of food, workout gear, cleaned space, etc.)
- Reject photos that are clearly unrelated (e.g. a selfie for a "make bed" task, or a random object)
- Accept slight variations — the image does not need to be perfect

Respond with EXACTLY this JSON format:
{"valid": true, "reason": "Brief reason"}
OR
{"valid": false, "reason": "Brief reason why it doesn't match"}

No extra text, only the JSON.`,
            },
            {
              type: "image_url",
              image_url: {
                url: `data:${imgMime};base64,${imageBase64}`,
                detail: "low",
              },
            },
          ],
        },
      ],
    });

    const content = response.choices[0]?.message?.content?.trim() ?? "";

    let result: { valid: boolean; reason: string };
    try {
      result = JSON.parse(content);
    } catch {
      const isPositive = content.toLowerCase().includes("true") || content.toLowerCase().includes("valid");
      result = { valid: isPositive, reason: content.slice(0, 120) };
    }

    return res.json(result);
  } catch (err: unknown) {
    console.error("Validation error:", err);
    return res.status(500).json({ valid: false, reason: "Validation service unavailable. Please try again." });
  }
});

export default router;
