"use client"

import { forwardRef } from "react"
import { MessageBubble } from "./message-bubble"
import { LoadingIndicator } from "./loading-indicator"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  imageUrl?: string
}

interface ChatWindowProps {
  messages: Message[]
  isLoading: boolean
}

export const ChatWindow = forwardRef<HTMLDivElement, ChatWindowProps>(({ messages, isLoading }, ref) => {
  return (
    <div className="flex-1 overflow-y-auto bg-background">
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-2">
        {messages.map((message) => (
          <MessageBubble key={message.id} role={message.role} content={message.content} imageUrl={message.imageUrl} />
        ))}

        {isLoading && (
          <div className="flex justify-start mb-4">
            <LoadingIndicator />
          </div>
        )}

        <div ref={ref} className="h-2" />
      </div>
    </div>
  )
})

ChatWindow.displayName = "ChatWindow"
