# GitHub Secrets 配置指南

## 配置步骤

### 1. Server酱（微信通知）

1. 访问 [Server酱官网](https://sct.ftqq.com/)
2. 使用GitHub账号登录
3. 点击「发送消息」获取 SendKey
4. 在GitHub仓库设置中添加 Secrets：
   - 名称：`SERVERCHAN_KEY`
   - 值：你的SendKey（如 `SCT1234567890abcdefghijklmnop`）

### 2. 邮件通知（可选）

在GitHub仓库设置中添加 Secrets：

| 名称 | 说明 | 示例值 |
|------|------|--------|
| `EMAIL_ENABLED` | 启用邮件通知 | `true` |
| `EMAIL_TO` | 接收邮件地址 | `your@email.com` |
| `EMAIL_USER` | SMTP用户名 | `your@email.com` |
| `EMAIL_PASS` | SMTP密码或授权码 | `xxxxxx` |

### 3. 验证配置

推送代码后，可以在 GitHub Actions 日志中查看通知是否发送成功。

## 测试通知

1. 手动触发 workflow：
   - 进入 Actions 页面
   - 选择 "Daily Study Progress"
   - 点击 "Run workflow"

2. 检查是否收到：
   - 微信推送
   - 邮件通知
