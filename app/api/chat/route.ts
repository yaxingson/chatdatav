import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { message, context } = await request.json()

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock AI response based on message content
    let response = "我理解您的需求，让我为您分析数据并生成相应的图表。"
    let charts: string[] = []
    let insights: string[] = []

    if (message.includes("销售") || message.includes("revenue")) {
      response = "我已经分析了您的销售数据，发现了一些有趣的趋势。让我为您生成销售分析图表。"
      charts = ["sales-trend", "revenue-breakdown"]
      insights = [
        "销售额在过去3个月呈上升趋势，增长率为15%",
        "产品A占总销售额的40%，是主要收入来源",
        "周末销售表现优于工作日，建议加强周末营销",
      ]
    } else if (message.includes("用户") || message.includes("user")) {
      response = "基于用户行为数据分析，我发现了用户活跃度的一些模式。"
      charts = ["user-activity", "user-retention"]
      insights = ["用户活跃高峰期在12:00-16:00", "移动端用户占比达到65%", "新用户留存率在第7天为42%"]
    } else if (message.includes("图表") || message.includes("chart")) {
      response = "我可以为您生成多种类型的图表，包括折线图、柱状图、饼图等。请告诉我您想要分析的具体数据。"
      charts = ["chart-template"]
    }

    return NextResponse.json({
      message: response,
      charts,
      insights,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json({ error: "处理请求时出现错误" }, { status: 500 })
  }
}
