"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Lightbulb,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Brain,
  Target,
  Zap,
  Sparkles,
} from "lucide-react"

interface Insight {
  id: string
  type: "trend" | "anomaly" | "opportunity" | "warning" | "success"
  title: string
  description: string
  confidence: number
  impact: "high" | "medium" | "low"
  category: string
  data: any
  recommendations: string[]
  createdAt: Date
}

interface AnalysisResult {
  summary: string
  keyMetrics: {
    label: string
    value: string
    change: number
    trend: "up" | "down" | "stable"
  }[]
  insights: Insight[]
  predictions: {
    metric: string
    current: number
    predicted: number
    confidence: number
  }[]
}

export function InsightsPanel() {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult>({
    summary:
      "基于当前数据分析，系统识别出多个重要趋势和机会点。销售数据显示稳定增长态势，用户活跃度在特定时段表现突出，建议重点关注产品A的市场表现和用户行为模式的变化。",
    keyMetrics: [
      { label: "总销售额", value: "¥2,847,392", change: 12.5, trend: "up" },
      { label: "活跃用户", value: "15,420", change: -2.3, trend: "down" },
      { label: "转化率", value: "3.24%", change: 8.7, trend: "up" },
      { label: "平均订单价值", value: "¥184.50", change: 0.8, trend: "stable" },
    ],
    insights: [
      {
        id: "1",
        type: "trend",
        title: "销售额持续增长趋势",
        description: "过去6个月销售额呈现稳定上升趋势，月均增长率达到12.5%，预计下月将突破300万元大关。",
        confidence: 92,
        impact: "high",
        category: "销售分析",
        data: { growth: 12.5, period: "6个月" },
        recommendations: ["继续保持当前销售策略", "考虑扩大市场投入", "优化供应链以应对增长需求"],
        createdAt: new Date("2024-01-15"),
      },
      {
        id: "2",
        type: "opportunity",
        title: "产品A市场潜力巨大",
        description: "产品A在所有产品中表现最佳，占总销售额的40%，但市场渗透率仍有提升空间。",
        confidence: 87,
        impact: "high",
        category: "产品分析",
        data: { marketShare: 40, potential: 65 },
        recommendations: ["加大产品A的营销投入", "开发产品A的衍生版本", "分析竞争对手策略"],
        createdAt: new Date("2024-01-16"),
      },
      {
        id: "3",
        type: "warning",
        title: "用户活跃度轻微下降",
        description: "近期用户活跃度出现2.3%的下降，主要集中在移动端用户，需要关注用户体验问题。",
        confidence: 78,
        impact: "medium",
        category: "用户行为",
        data: { decline: -2.3, platform: "移动端" },
        recommendations: ["优化移动端用户体验", "推出用户留存活动", "分析用户流失原因"],
        createdAt: new Date("2024-01-17"),
      },
      {
        id: "4",
        type: "anomaly",
        title: "周末销售异常高峰",
        description: "数据显示周末销售额比工作日高出35%，这一模式在过去3个月中持续出现。",
        confidence: 95,
        impact: "medium",
        category: "时间分析",
        data: { weekendBoost: 35, consistency: "3个月" },
        recommendations: ["增加周末营销活动", "优化周末客服支持", "调整库存分配策略"],
        createdAt: new Date("2024-01-18"),
      },
      {
        id: "5",
        type: "success",
        title: "转化率显著提升",
        description: "网站转化率在过去月份提升了8.7%，主要得益于页面优化和用户体验改进。",
        confidence: 89,
        impact: "high",
        category: "转化分析",
        data: { improvement: 8.7, factor: "页面优化" },
        recommendations: ["继续优化转化漏斗", "A/B测试新的页面设计", "分析高转化页面特征"],
        createdAt: new Date("2024-01-19"),
      },
    ],
    predictions: [
      { metric: "下月销售额", current: 284739, predicted: 319230, confidence: 85 },
      { metric: "用户增长", current: 15420, predicted: 16100, confidence: 72 },
      { metric: "转化率", current: 3.24, predicted: 3.45, confidence: 78 },
    ],
  })

  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [selectedInsight, setSelectedInsight] = useState<string>("1")

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "trend":
        return TrendingUp
      case "anomaly":
        return AlertTriangle
      case "opportunity":
        return Target
      case "warning":
        return AlertTriangle
      case "success":
        return CheckCircle
      default:
        return Lightbulb
    }
  }

  const getInsightColor = (type: string) => {
    switch (type) {
      case "trend":
        return "text-blue-500"
      case "anomaly":
        return "text-yellow-500"
      case "opportunity":
        return "text-green-500"
      case "warning":
        return "text-orange-500"
      case "success":
        return "text-emerald-500"
      default:
        return "text-primary"
    }
  }

  const runAnalysis = () => {
    setIsAnalyzing(true)
    // Simulate AI analysis
    setTimeout(() => {
      setIsAnalyzing(false)
    }, 3000)
  }

  const currentInsight = analysisResult.insights.find((i) => i.id === selectedInsight)

  return (
    <div className="h-full p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-2 flex items-center gap-2">
              <Brain className="h-6 w-6 text-primary" />
              AI 数据洞察
            </h2>
            <p className="text-muted-foreground">基于机器学习算法自动发现数据中的趋势、异常和机会</p>
          </div>

          <Button onClick={runAnalysis} disabled={isAnalyzing} className="flex items-center gap-2">
            {isAnalyzing ? (
              <>
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                分析中...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                重新分析
              </>
            )}
          </Button>
        </div>

        {/* Summary Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              分析摘要
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed mb-4">{analysisResult.summary}</p>

            <div className="grid md:grid-cols-4 gap-4">
              {analysisResult.keyMetrics.map((metric, index) => (
                <div key={index} className="p-4 rounded-lg bg-accent/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">{metric.label}</span>
                    <div className="flex items-center gap-1">
                      {metric.trend === "up" && <TrendingUp className="h-3 w-3 text-green-500" />}
                      {metric.trend === "down" && <TrendingDown className="h-3 w-3 text-red-500" />}
                      <span
                        className={`text-xs ${
                          metric.trend === "up"
                            ? "text-green-500"
                            : metric.trend === "down"
                              ? "text-red-500"
                              : "text-muted-foreground"
                        }`}
                      >
                        {metric.change > 0 ? "+" : ""}
                        {metric.change}%
                      </span>
                    </div>
                  </div>
                  <div className="text-lg font-semibold">{metric.value}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Insights List */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">发现的洞察</CardTitle>
                <CardDescription>AI识别出的关键发现</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-96">
                  <div className="space-y-2">
                    {analysisResult.insights.map((insight) => {
                      const Icon = getInsightIcon(insight.type)
                      return (
                        <Button
                          key={insight.id}
                          variant={selectedInsight === insight.id ? "default" : "ghost"}
                          className="w-full justify-start h-auto p-3"
                          onClick={() => setSelectedInsight(insight.id)}
                        >
                          <div className="flex items-start gap-3 w-full">
                            <Icon className={`h-4 w-4 mt-0.5 ${getInsightColor(insight.type)}`} />
                            <div className="text-left flex-1">
                              <div className="font-medium text-sm mb-1">{insight.title}</div>
                              <div className="text-xs text-muted-foreground mb-2">{insight.category}</div>
                              <div className="flex items-center gap-2">
                                <Badge variant="secondary" className="text-xs">
                                  {insight.impact === "high"
                                    ? "高影响"
                                    : insight.impact === "medium"
                                      ? "中影响"
                                      : "低影响"}
                                </Badge>
                                <span className="text-xs text-muted-foreground">{insight.confidence}% 置信度</span>
                              </div>
                            </div>
                          </div>
                        </Button>
                      )
                    })}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Insight Detail */}
          <div className="lg:col-span-2">
            {currentInsight && (
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      {(() => {
                        const Icon = getInsightIcon(currentInsight.type)
                        return <Icon className={`h-5 w-5 mt-0.5 ${getInsightColor(currentInsight.type)}`} />
                      })()}
                      <div>
                        <CardTitle className="text-lg">{currentInsight.title}</CardTitle>
                        <CardDescription className="mt-1">
                          {currentInsight.category} • {currentInsight.createdAt.toLocaleDateString()}
                        </CardDescription>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{currentInsight.confidence}% 置信度</Badge>
                      <Badge
                        variant={
                          currentInsight.impact === "high"
                            ? "default"
                            : currentInsight.impact === "medium"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {currentInsight.impact === "high"
                          ? "高影响"
                          : currentInsight.impact === "medium"
                            ? "中影响"
                            : "低影响"}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-medium mb-2">详细分析</h4>
                    <p className="text-muted-foreground leading-relaxed">{currentInsight.description}</p>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">置信度评估</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>数据质量</span>
                        <span>{currentInsight.confidence}%</span>
                      </div>
                      <Progress value={currentInsight.confidence} className="h-2" />
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">建议行动</h4>
                    <div className="space-y-2">
                      {currentInsight.recommendations.map((rec, index) => (
                        <div key={index} className="flex items-start gap-2 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span className="text-muted-foreground">{rec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Predictions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              预测分析
            </CardTitle>
            <CardDescription>基于历史数据的未来趋势预测</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              {analysisResult.predictions.map((prediction, index) => (
                <div key={index} className="p-4 rounded-lg bg-accent/30">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium">{prediction.metric}</h4>
                    <Badge variant="outline" className="text-xs">
                      {prediction.confidence}% 准确率
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">当前值</span>
                      <span className="font-medium">{prediction.current.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">预测值</span>
                      <span className="font-medium text-primary">{prediction.predicted.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">变化</span>
                      <span
                        className={`font-medium ${
                          prediction.predicted > prediction.current ? "text-green-500" : "text-red-500"
                        }`}
                      >
                        {prediction.predicted > prediction.current ? "+" : ""}
                        {(((prediction.predicted - prediction.current) / prediction.current) * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
