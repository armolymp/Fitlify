import Image from "next/image"

interface MessageBubbleProps {
  role: "user" | "assistant"
  content: string
  imageUrl?: string
}

export function MessageBubble({ role, content, imageUrl }: MessageBubbleProps) {
  const isAssistant = role === "assistant"

  return (
    <div className={`flex ${isAssistant ? "justify-start" : "justify-end"} mb-4`}>
      <div
        className={`max-w-2xl rounded-lg px-4 py-3 ${
          isAssistant
            ? "bg-muted text-foreground rounded-tl-none"
            : "bg-primary text-primary-foreground rounded-tr-none"
        }`}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">{content}</p>

        {imageUrl && (
          <div className="mt-4 rounded-md overflow-hidden shadow-md hover:shadow-lg transition-shadow">
            <div className="relative w-full bg-muted/50">
              <Image
                src={imageUrl || "/placeholder.svg"}
                alt="Generated fitness exercise"
                width={400}
                height={400}
                className="w-full h-auto object-cover"
                priority
                quality={85}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
