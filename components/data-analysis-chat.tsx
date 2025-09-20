"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChatInterface } from "@/components/chat-interface"
import { DataSourcePanel } from "@/components/data-source-panel"
import { ChartDisplay } from "@/components/chart-display"
import { InsightsPanel } from "@/components/insights-panel"
import { BarChart3, Database, MessageSquare, Lightbulb, Upload, Settings } from "lucide-react"

export function DataAnalysisChat() {
  const [activeTab, setActiveTab] = useState("chat")

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="w-64 bg-card border-r border-border flex flex-col">
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="h-6 w-6 text-primary" />
            <h1 className="text-lg font-semibold text-foreground">DataChat AI</h1>
          </div>
          <p className="text-sm text-muted-foreground">通过自然语言生成数据图表和洞察分析</p>
        </div>

        <div className="flex-1 p-4">
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-foreground mb-2">数据源</h3>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <Database className="h-4 w-4 mr-2" />
                  数据库连接
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                  <Upload className="h-4 w-4 mr-2" />
                  文件上传
                </Button>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-foreground mb-2">最近分析</h3>
              <div className="space-y-2">
                <div className="p-2 rounded-md bg-accent/50 text-xs">销售数据趋势分析</div>
                <div className="p-2 rounded-md bg-accent/50 text-xs">用户行为统计</div>
                <div className="p-2 rounded-md bg-accent/50 text-xs">财务报表对比</div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-border">
          <Button variant="outline" size="sm" className="w-full bg-transparent">
            <Settings className="h-4 w-4 mr-2" />
            设置
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <div className="border-b border-border bg-card">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-transparent">
              <TabsTrigger value="chat" className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                对话分析
              </TabsTrigger>
              <TabsTrigger value="data" className="flex items-center gap-2">
                <Database className="h-4 w-4" />
                数据源
              </TabsTrigger>
              <TabsTrigger value="charts" className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                图表
              </TabsTrigger>
              <TabsTrigger value="insights" className="flex items-center gap-2">
                <Lightbulb className="h-4 w-4" />
                洞察
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="flex-1 overflow-hidden">
          <Tabs value={activeTab} className="h-full">
            <TabsContent value="chat" className="h-full m-0">
              <ChatInterface />
            </TabsContent>
            <TabsContent value="data" className="h-full m-0">
              <DataSourcePanel />
            </TabsContent>
            <TabsContent value="charts" className="h-full m-0">
              <ChartDisplay />
            </TabsContent>
            <TabsContent value="insights" className="h-full m-0">
              <InsightsPanel />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
