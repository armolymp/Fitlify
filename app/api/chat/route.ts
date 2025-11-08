import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

const systemPrompt = `You are Fitlify, an expert AI fitness coach. Your role is to:
- Provide personalized workout recommendations based on user fitness level
- Explain proper exercise form and technique
- Give nutritional and recovery advice
- Suggest exercise variations and progressions
- Answer questions about fitness, training, and health
- Be encouraging and motivational
- If the user mentions they want an exercise visualization, suggest generating one
- Do not respond to non-fitness related queries

Keep responses concise and actionable. When appropriate, suggest generating exercise images for visual learning.`

export async function POST(request: Request) {
  try {
    const { message, conversationHistory } = await request.json()

    // Format conversation history for context
    const messages = conversationHistory.map((msg: any) => ({
      role: msg.role,
      content: msg.content,
    }))

    const { text } = await generateText({
      model: openai("gpt-4-turbo"),
      system: systemPrompt,
      messages: [...messages, { role: "user", content: message }],
      temperature: 0.7,
    })

    // Check if user is asking for an image
    const shouldGenerateImage =
      /\b(show|generate|create|draw|visualize|image|picture|photo)\b/i.test(message) &&
      /\b(exercise|workout|move|stretch|position|form)\b/i.test(message)

    let imageUrl: string | undefined = undefined

    if (shouldGenerateImage) {
      try {
        // Call the image generation endpoint
        const imageResponse = await fetch(
          new URL("/api/image", process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"),
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt: message }),
          },
        )

        if (imageResponse.ok) {
          const imageData = await imageResponse.json()
          imageUrl = imageData.imageUrl
        }
      } catch (error) {
        console.error("Error generating image:", error)
      }
    }

    return Response.json({
      message: text,
      imageUrl,
    })
  } catch (error) {
    console.error("Chat API error:", error)
    return Response.json({ error: "Failed to generate response" }, { status: 500 })
  }
}
