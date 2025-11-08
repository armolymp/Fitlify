import { experimental_generateImage } from "ai"

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json()

    // Create a fitness-focused image prompt
    const enhancedPrompt = `A clear, instructional fitness image showing: ${prompt}. 
    Professional quality, proper form demonstration, well-lit, suitable for fitness instruction.`

    const image = await experimental_generateImage({
      model: "openai/dall-e-3",
      prompt: enhancedPrompt,
      size: "1024x1024",
      quality: "standard",
      n: 1,
    })

    return Response.json({
      imageUrl: image.url,
    })
  } catch (error) {
    console.error("Image generation error:", error)
    return Response.json({ error: "Failed to generate image" }, { status: 500 })
  }
}
