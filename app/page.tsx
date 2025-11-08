"use client"

import { useRef, useEffect } from "react"
import { ChatWindow } from "@/components/chat-window"
import { ChatInput } from "@/components/chat-input"
import { ChatHeader } from "@/components/chat-header"
import { useChat } from "@/hooks/use-chat"

export default function Home() {
  const { messages, isLoading, error, sendMessage } = useChat()
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  return (
    <div className="flex flex-col h-screen bg-background">
      <ChatHeader />
      <ChatWindow messages={messages} isLoading={isLoading} ref={messagesEndRef} />
      <ChatInput onSendMessage={sendMessage} isLoading={isLoading} />
      {error && <div className="px-4 py-2 bg-destructive/10 text-destructive text-sm text-center">{error}</div>}
    </div>
  )
}
