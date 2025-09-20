"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Upload, Database, FileText, CheckCircle, AlertCircle, Trash2, Eye, Download } from "lucide-react"

interface DataSource {
  id: string
  name: string
  type: "file" | "database"
  status: "connected" | "error" | "loading"
  size?: string
  rows?: number
  columns?: number
  lastUpdated: Date
}

export function DataSourcePanel() {
  const [dataSources, setDataSources] = useState<DataSource[]>([
    {
      id: "1",
      name: "sales_data.csv",
      type: "file",
      status: "connected",
      size: "2.3 MB",
      rows: 15420,
      columns: 8,
      lastUpdated: new Date("2024-01-15"),
    },
    {
      id: "2",
      name: "MySQL - 用户数据库",
      type: "database",
      status: "connected",
      rows: 45230,
      columns: 12,
      lastUpdated: new Date("2024-01-16"),
    },
  ])

  const [isUploading, setIsUploading] = useState(false)
  const [dbConnection, setDbConnection] = useState({
    host: "",
    port: "",
    database: "",
    username: "",
    password: "",
  })

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files) return

    setIsUploading(true)

    // Simulate file upload
    setTimeout(() => {
      const newDataSource: DataSource = {
        id: Date.now().toString(),
        name: files[0].name,
        type: "file",
        status: "connected",
        size: `${(files[0].size / 1024 / 1024).toFixed(1)} MB`,
        rows: Math.floor(Math.random() * 10000) + 1000,
        columns: Math.floor(Math.random() * 10) + 5,
        lastUpdated: new Date(),
      }

      setDataSources((prev) => [...prev, newDataSource])
      setIsUploading(false)
    }, 2000)
  }

  const handleDatabaseConnect = () => {
    const newDataSource: DataSource = {
      id: Date.now().toString(),
      name: `${dbConnection.database} - ${dbConnection.host}`,
      type: "database",
      status: "loading",
      lastUpdated: new Date(),
    }

    setDataSources((prev) => [...prev, newDataSource])

    // Simulate connection
    setTimeout(() => {
      setDataSources((prev) =>
        prev.map((ds) => (ds.id === newDataSource.id ? { ...ds, status: "connected", rows: 25430, columns: 15 } : ds)),
      )
    }, 3000)
  }

  const removeDataSource = (id: string) => {
    setDataSources((prev) => prev.filter((ds) => ds.id !== id))
  }

  return (
    <div className="h-full p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-foreground mb-2">数据源管理</h2>
          <p className="text-muted-foreground">连接和管理你的数据源，支持文件上传和数据库连接</p>
        </div>

        <Tabs defaultValue="sources" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="sources">已连接数据源</TabsTrigger>
            <TabsTrigger value="connect">添加数据源</TabsTrigger>
          </TabsList>

          <TabsContent value="sources" className="space-y-4">
            <div className="grid gap-4">
              {dataSources.map((source) => (
                <Card key={source.id} className="relative">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {source.type === "file" ? (
                          <FileText className="h-5 w-5 text-primary" />
                        ) : (
                          <Database className="h-5 w-5 text-primary" />
                        )}
                        <div>
                          <CardTitle className="text-base">{source.name}</CardTitle>
                          <CardDescription>{source.type === "file" ? "文件数据源" : "数据库连接"}</CardDescription>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge
                          variant={
                            source.status === "connected"
                              ? "default"
                              : source.status === "error"
                                ? "destructive"
                                : "secondary"
                          }
                          className="flex items-center gap-1"
                        >
                          {source.status === "connected" && <CheckCircle className="h-3 w-3" />}
                          {source.status === "error" && <AlertCircle className="h-3 w-3" />}
                          {source.status === "loading" && (
                            <div className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
                          )}
                          {source.status === "connected" ? "已连接" : source.status === "error" ? "连接错误" : "连接中"}
                        </Badge>

                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => removeDataSource(source.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      {source.size && (
                        <div>
                          <div className="text-muted-foreground">文件大小</div>
                          <div className="font-medium">{source.size}</div>
                        </div>
                      )}
                      {source.rows && (
                        <div>
                          <div className="text-muted-foreground">数据行数</div>
                          <div className="font-medium">{source.rows.toLocaleString()}</div>
                        </div>
                      )}
                      {source.columns && (
                        <div>
                          <div className="text-muted-foreground">列数</div>
                          <div className="font-medium">{source.columns}</div>
                        </div>
                      )}
                      <div>
                        <div className="text-muted-foreground">最后更新</div>
                        <div className="font-medium">{source.lastUpdated.toLocaleDateString()}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {dataSources.length === 0 && (
                <Card className="p-8 text-center">
                  <div className="text-muted-foreground">
                    <Database className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>还没有连接任何数据源</p>
                    <p className="text-sm mt-1">点击"添加数据源"开始使用</p>
                  </div>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="connect" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* File Upload */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Upload className="h-5 w-5" />
                    文件上传
                  </CardTitle>
                  <CardDescription>支持 CSV, Excel, JSON 等格式文件</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <div className="text-sm text-muted-foreground mb-2">拖拽文件到此处或点击选择文件</div>
                    <input
                      type="file"
                      accept=".csv,.xlsx,.xls,.json"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={isUploading}
                      onClick={() => document.getElementById("file-upload")?.click()}
                    >
                      {isUploading ? "上传中..." : "选择文件"}
                    </Button>
                  </div>

                  <div className="text-xs text-muted-foreground">
                    支持的格式: CSV, Excel (.xlsx, .xls), JSON
                    <br />
                    最大文件大小: 100MB
                  </div>
                </CardContent>
              </Card>

              {/* Database Connection */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="h-5 w-5" />
                    数据库连接
                  </CardTitle>
                  <CardDescription>连接到 MySQL, PostgreSQL, MongoDB 等数据库</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="host">主机地址</Label>
                      <Input
                        id="host"
                        placeholder="localhost"
                        value={dbConnection.host}
                        onChange={(e) => setDbConnection((prev) => ({ ...prev, host: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="port">端口</Label>
                      <Input
                        id="port"
                        placeholder="3306"
                        value={dbConnection.port}
                        onChange={(e) => setDbConnection((prev) => ({ ...prev, port: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="database">数据库名</Label>
                    <Input
                      id="database"
                      placeholder="my_database"
                      value={dbConnection.database}
                      onChange={(e) => setDbConnection((prev) => ({ ...prev, database: e.target.value }))}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="username">用户名</Label>
                      <Input
                        id="username"
                        placeholder="username"
                        value={dbConnection.username}
                        onChange={(e) => setDbConnection((prev) => ({ ...prev, username: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">密码</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="password"
                        value={dbConnection.password}
                        onChange={(e) => setDbConnection((prev) => ({ ...prev, password: e.target.value }))}
                      />
                    </div>
                  </div>

                  <Button
                    className="w-full"
                    onClick={handleDatabaseConnect}
                    disabled={!dbConnection.host || !dbConnection.database}
                  >
                    连接数据库
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Quick Connect Templates */}
            <Card>
              <CardHeader>
                <CardTitle>快速连接模板</CardTitle>
                <CardDescription>使用预设模板快速连接常用数据源</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent">
                    <Database className="h-6 w-6" />
                    <div className="text-center">
                      <div className="font-medium">MySQL</div>
                      <div className="text-xs text-muted-foreground">关系型数据库</div>
                    </div>
                  </Button>

                  <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent">
                    <Database className="h-6 w-6" />
                    <div className="text-center">
                      <div className="font-medium">PostgreSQL</div>
                      <div className="text-xs text-muted-foreground">开源数据库</div>
                    </div>
                  </Button>

                  <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent">
                    <Database className="h-6 w-6" />
                    <div className="text-center">
                      <div className="font-medium">MongoDB</div>
                      <div className="text-xs text-muted-foreground">文档数据库</div>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
