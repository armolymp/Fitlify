"use client"

import { useState, useCallback } from "react"

export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  imageUrl?: string
  timestamp?: number
}

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hey! I'm Fitlify, your AI-powered fitness guide. I'm here to help you with personalized workout routines, exercise tips, form corrections, and fitness advice. What would you like to work on today?",
      timestamp: Date.now(),
    },
  ])

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const addMessage = useCallback((message: Omit<Message, "id" | "timestamp">) => {
    const newMessage: Message = {
      ...message,
      id: Date.now().toString(),
      timestamp: Date.now(),
    }
    setMessages((prev) => [...prev, newMessage])
    return newMessage
  }, [])

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim()) return

      // Add user message
      addMessage({
        role: "user",
        content,
      })

      setIsLoading(true)
      setError(null)

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: content,
            conversationHistory: messages,
          }),
        })

        if (!response.ok) {
          throw new Error("Failed to get response")
        }

        const data = await response.json()

        addMessage({
          role: "assistant",
          content: data.message,
          imageUrl: data.imageUrl,
        })
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "An error occurred"
        setError(errorMessage)

        addMessage({
          role: "assistant",
          content: `Sorry, I encountered an error: ${errorMessage}. Please try again.`,
        })
      } finally {
        setIsLoading(false)
      }
    },
    [messages, addMessage],
  )

  const clearMessages = useCallback(() => {
    setMessages([
      {
        id: "1",
        role: "assistant",
        content:
          "Hey! I'm Fitlify, your AI-powered fitness guide. I'm here to help you with personalized workout routines, exercise tips, form corrections, and fitness advice. What would you like to work on today?",
        timestamp: Date.now(),
      },
    ])
    setError(null)
  }, [])

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearMessages,
    addMessage,
  }
}
