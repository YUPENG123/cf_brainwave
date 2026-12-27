import { Hono } from 'hono'

const app = new Hono()

// 1. 编写你的后端 API 路由（建议统一加上 /api 前缀，与前端页面路径区分）
app.get('/api/hello', (c) => {
  return c.json({
    message: '来自 Hono 后端的问候！',
    time: new Date().toISOString(),
  })
})

// 2. 其他非 /api 开头的请求，交给静态资源托管（即你的 React 前端页面）
// 注意：由于你配置了 single-page-application，未匹配到的页面路由会自动返回 index.html
export default app