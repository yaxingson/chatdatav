"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart3, LineChart, PieChart, TrendingUp, Download, Share, Settings, Maximize2 } from "lucide-react"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart as RechartsLineChart,
  Line,
  PieChart as RechartsPieChart,
  Cell,
  Pie,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

// Sample data
const salesData = [
  { month: "1月", sales: 4000, revenue: 2400, profit: 1600 },
  { month: "2月", sales: 3000, revenue: 1398, profit: 1200 },
  { month: "3月", sales: 2000, revenue: 9800, profit: 2800 },
  { month: "4月", sales: 2780, revenue: 3908, profit: 2000 },
  { month: "5月", sales: 1890, revenue: 4800, profit: 2181 },
  { month: "6月", sales: 2390, revenue: 3800, profit: 2500 },
]

const categoryData = [
  { name: "产品A", value: 400, color: "#8884d8" },
  { name: "产品B", value: 300, color: "#82ca9d" },
  { name: "产品C", value: 300, color: "#ffc658" },
  { name: "产品D", value: 200, color: "#ff7c7c" },
  { name: "产品E", value: 150, color: "#8dd1e1" },
]

const userBehaviorData = [
  { time: "00:00", users: 120, sessions: 80 },
  { time: "04:00", users: 80, sessions: 50 },
  { time: "08:00", users: 300, sessions: 200 },
  { time: "12:00", users: 450, sessions: 320 },
  { time: "16:00", users: 380, sessions: 280 },
  { time: "20:00", users: 250, sessions: 180 },
]

interface ChartConfig {
  id: string
  title: string
  description: string
  type: "line" | "bar" | "area" | "pie"
  data: any[]
  createdAt: Date
  insights: string[]
}

export function ChartDisplay() {
  const [charts, setCharts] = useState<ChartConfig[]>([
    {
      id: "1",
      title: "销售趋势分析",
      description: "过去6个月的销售、收入和利润趋势",
      type: "area",
      data: salesData,
      createdAt: new Date("2024-01-15"),
      insights: ["3月份收入出现显著增长，达到9800", "整体销售趋势呈现波动但稳定的状态", "利润率在5月份达到最高点"],
    },
    {
      id: "2",
      title: "产品销售占比",
      description: "各产品类别的销售份额分布",
      type: "pie",
      data: categoryData,
      createdAt: new Date("2024-01-16"),
      insights: ["产品A占据最大市场份额，达到28.6%", "产品B和C的销售表现相当，各占21.4%", "产品E需要加强营销推广"],
    },
    {
      id: "3",
      title: "用户活跃度分析",
      description: "24小时用户访问和会话数据",
      type: "line",
      data: userBehaviorData,
      createdAt: new Date("2024-01-17"),
      insights: ["用户活跃高峰期在12:00-16:00", "凌晨时段用户数量最低", "会话转化率在中午时段最高"],
    },
  ])

  const [selectedChart, setSelectedChart] = useState<string>("1")
  const [chartType, setChartType] = useState<"line" | "bar" | "area" | "pie">("area")

  const renderChart = (chart: ChartConfig) => {
    const commonProps = {
      width: "100%",
      height: 300,
      data: chart.data,
    }

    switch (chart.type) {
      case "area":
        return (
          <ResponsiveContainer {...commonProps}>
            <AreaChart data={chart.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                }}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="sales"
                stackId="1"
                stroke="hsl(var(--chart-1))"
                fill="hsl(var(--chart-1))"
                fillOpacity={0.6}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stackId="1"
                stroke="hsl(var(--chart-2))"
                fill="hsl(var(--chart-2))"
                fillOpacity={0.6}
              />
              <Area
                type="monotone"
                dataKey="profit"
                stackId="1"
                stroke="hsl(var(--chart-3))"
                fill="hsl(var(--chart-3))"
                fillOpacity={0.6}
              />
            </AreaChart>
          </ResponsiveContainer>
        )

      case "bar":
        return (
          <ResponsiveContainer {...commonProps}>
            <BarChart data={chart.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                }}
              />
              <Legend />
              <Bar dataKey="sales" fill="hsl(var(--chart-1))" />
              <Bar dataKey="revenue" fill="hsl(var(--chart-2))" />
              <Bar dataKey="profit" fill="hsl(var(--chart-3))" />
            </BarChart>
          </ResponsiveContainer>
        )

      case "line":
        return (
          <ResponsiveContainer {...commonProps}>
            <RechartsLineChart data={chart.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="users" stroke="hsl(var(--chart-1))" strokeWidth={2} />
              <Line type="monotone" dataKey="sessions" stroke="hsl(var(--chart-2))" strokeWidth={2} />
            </RechartsLineChart>
          </ResponsiveContainer>
        )

      case "pie":
        return (
          <ResponsiveContainer {...commonProps}>
            <RechartsPieChart>
              <Pie
                data={chart.data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {chart.data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                }}
              />
            </RechartsPieChart>
          </ResponsiveContainer>
        )

      default:
        return null
    }
  }

  const currentChart = charts.find((c) => c.id === selectedChart)

  return (
    <div className="h-full p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-2">图表展示</h2>
            <p className="text-muted-foreground">查看和管理生成的数据可视化图表</p>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              导出
            </Button>
            <Button variant="outline" size="sm">
              <Share className="h-4 w-4 mr-2" />
              分享
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Chart List */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">图表列表</CardTitle>
                <CardDescription>选择要查看的图表</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {charts.map((chart) => (
                  <Button
                    key={chart.id}
                    variant={selectedChart === chart.id ? "default" : "ghost"}
                    className="w-full justify-start h-auto p-3"
                    onClick={() => setSelectedChart(chart.id)}
                  >
                    <div className="flex items-center gap-2 w-full">
                      {chart.type === "line" && <LineChart className="h-4 w-4" />}
                      {chart.type === "bar" && <BarChart3 className="h-4 w-4" />}
                      {chart.type === "area" && <TrendingUp className="h-4 w-4" />}
                      {chart.type === "pie" && <PieChart className="h-4 w-4" />}
                      <div className="text-left flex-1">
                        <div className="font-medium text-sm">{chart.title}</div>
                        <div className="text-xs text-muted-foreground">{chart.createdAt.toLocaleDateString()}</div>
                      </div>
                    </div>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Chart Display */}
          <div className="lg:col-span-3">
            {currentChart && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {currentChart.title}
                        <Badge variant="secondary" className="text-xs">
                          {currentChart.type}
                        </Badge>
                      </CardTitle>
                      <CardDescription>{currentChart.description}</CardDescription>
                    </div>

                    <div className="flex items-center gap-2">
                      <Select
                        value={currentChart.type}
                        onValueChange={(value: any) => {
                          setCharts((prev) => prev.map((c) => (c.id === selectedChart ? { ...c, type: value } : c)))
                        }}
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="line">折线图</SelectItem>
                          <SelectItem value="bar">柱状图</SelectItem>
                          <SelectItem value="area">面积图</SelectItem>
                          <SelectItem value="pie">饼图</SelectItem>
                        </SelectContent>
                      </Select>

                      <Button variant="outline" size="sm">
                        <Settings className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Maximize2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="mb-6">{renderChart(currentChart)}</div>

                  {/* Chart Insights */}
                  <div className="border-t border-border pt-4">
                    <h4 className="font-medium text-sm mb-3 flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      数据洞察
                    </h4>
                    <div className="space-y-2">
                      {currentChart.insights.map((insight, index) => (
                        <div key={index} className="flex items-start gap-2 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span className="text-muted-foreground">{insight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Chart Templates */}
        <Card>
          <CardHeader>
            <CardTitle>图表模板</CardTitle>
            <CardDescription>快速创建常用类型的图表</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-24 flex flex-col items-center gap-2 bg-transparent">
                <TrendingUp className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-medium text-sm">趋势分析</div>
                  <div className="text-xs text-muted-foreground">时间序列数据</div>
                </div>
              </Button>

              <Button variant="outline" className="h-24 flex flex-col items-center gap-2 bg-transparent">
                <BarChart3 className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-medium text-sm">对比分析</div>
                  <div className="text-xs text-muted-foreground">分类数据对比</div>
                </div>
              </Button>

              <Button variant="outline" className="h-24 flex flex-col items-center gap-2 bg-transparent">
                <PieChart className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-medium text-sm">占比分析</div>
                  <div className="text-xs text-muted-foreground">部分与整体</div>
                </div>
              </Button>

              <Button variant="outline" className="h-24 flex flex-col items-center gap-2 bg-transparent">
                <LineChart className="h-6 w-6" />
                <div className="text-center">
                  <div className="font-medium text-sm">关联分析</div>
                  <div className="text-xs text-muted-foreground">变量关系</div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
