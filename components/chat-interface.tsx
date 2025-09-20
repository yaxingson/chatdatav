"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Send, Bot, User, BarChart3, TrendingUp, PieChart, Upload } from "lucide-react"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  timestamp: Date
  charts?: string[]
  insights?: string[]
}

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content:
        "你好！我是DataChat AI，可以帮你分析数据并生成图表。你可以：\n\n• 上传CSV、Excel文件进行分析\n• 连接数据库查询数据\n• 用自然语言描述你想要的图表\n• 获取数据洞察和趋势分析\n\n请告诉我你想分析什么数据？",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    const currentInput = input
    setInput("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: currentInput,
          context: messages.slice(-5), // Send last 5 messages for context
        }),
      })

      const data = await response.json()

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: data.message,
        timestamp: new Date(),
        charts: data.charts,
        insights: data.insights,
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("Chat error:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: "抱歉，处理您的请求时出现了错误。请稍后再试。",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const quickActions = [
    { label: "生成销售趋势图", icon: TrendingUp },
    { label: "分析用户行为", icon: BarChart3 },
    { label: "创建饼图分析", icon: PieChart },
    { label: "上传数据文件", icon: Upload },
  ]

  return (
    <div className="flex flex-col h-full">
      {/* Chat Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4 max-w-4xl mx-auto">
          {messages.map((message) => (
            <div key={message.id} className={`flex gap-3 ${message.type === "user" ? "justify-end" : "justify-start"}`}>
              {message.type === "assistant" && (
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <Bot className="h-4 w-4 text-primary-foreground" />
                  </div>
                </div>
              )}

              <div className={`max-w-2xl ${message.type === "user" ? "order-1" : ""}`}>
                <Card
                  className={`p-4 ${
                    message.type === "user" ? "bg-primary text-primary-foreground ml-auto" : "bg-card"
                  }`}
                >
                  <div className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</div>

                  {message.charts && message.charts.length > 0 && (
                    <div className="mt-3 space-y-2">
                      <div className="text-xs font-medium opacity-80">生成的图表:</div>
                      <div className="flex gap-2 flex-wrap">
                        {message.charts.map((chart, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            <BarChart3 className="h-3 w-3 mr-1" />
                            {chart}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {message.insights && message.insights.length > 0 && (
                    <div className="mt-3 space-y-2">
                      <div className="text-xs font-medium opacity-80">数据洞察:</div>
                      <div className="space-y-1">
                        {message.insights.map((insight, index) => (
                          <div key={index} className="text-xs p-2 rounded bg-accent/20">
                            • {insight}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>

                <div className="text-xs text-muted-foreground mt-1 px-1">{message.timestamp.toLocaleTimeString()}</div>
              </div>

              {message.type === "user" && (
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                    <User className="h-4 w-4 text-secondary-foreground" />
                  </div>
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3 justify-start">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <Bot className="h-4 w-4 text-primary-foreground" />
                </div>
              </div>
              <Card className="p-4 bg-card">
                <div className="flex items-center gap-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-primary rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-primary rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                  <span className="text-sm text-muted-foreground">正在分析数据...</span>
                </div>
              </Card>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Quick Actions */}
      <div className="border-t border-border p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex gap-2 mb-4 overflow-x-auto">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="flex items-center gap-2 whitespace-nowrap bg-transparent"
                onClick={() => setInput(action.label)}
              >
                <action.icon className="h-4 w-4" />
                {action.label}
              </Button>
            ))}
          </div>

          {/* Input */}
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="描述你想要的数据分析或图表..."
              className="flex-1"
              onKeyPress={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
            />
            <Button onClick={handleSend} disabled={isLoading || !input.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
