# 发布状态

生产基线为 `4a9d1844`（GitHub Actions 和 Cloudflare Pages 检查成功）。基线审计时，正式域名 328 个首选路径跟随重定向后返回 HTTP 200，sitemap 与该基线相符。

独立分支用于验证本轮改造。由于项目标杆和重点质量门尚未全部验收，本轮不合入 main。生产版本和 IndexNow 无新增操作。

正式域名随机不存在 URL 返回 HTTP 404。旧 `/database/` 和 `/tools/` 分别返回 301 跳转至图鉴和启动工具集合。
