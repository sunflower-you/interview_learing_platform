# 学习进度追踪指南

## 每日任务与进度系统

本项目提供每日学习任务推送和进度追踪功能。

## 定时任务

| 时间 | 内容 | 触发 |
|------|------|------|
| 早上 5:30 | 发送当日学习任务清单 | 自动 |
| 晚上 5:30 | 发送学习进度与奖励 | 自动 |

## 使用方法

### 1. 查看今日任务

```bash
python progress_tracker.py --today
```

输出示例：
```
📅 今天是 2024-01-15 周一

📋 今日任务清单：
----------------------------------------
  1. C++: 复习static/virtual/delete关键字
  2. Python: 练习类与继承
  3. 复习: 完成上周学习笔记整理
----------------------------------------
```

### 2. 记录学习进度

完成学习后，记录当日进度：

```bash
# 记录今日完成的任务
python progress_tracker.py --date 2024-01-15 --tasks "1,2" --note "完成了前两个任务"

# 记录今天（简写）
python progress_tracker.py --today --tasks "1,2,3"
```

参数说明：
- `--date`: 日期，格式 YYYY-MM-DD
- `--today`: 使用今天日期
- `--tasks`: 完成任务编号，逗号分隔
- `--note`: 备注（可选）

### 3. 查看进度

```bash
# 查看今日进度
python progress_tracker.py --show

# 查看指定日期
python progress_tracker.py --show 2024-01-15

# 查看本周汇总
python progress_tracker.py --week
```

## 奖励机制

根据每日完成情况，发送不同的鼓励话语：

| 完成率 | 奖励等级 | 示例奖励 |
|--------|----------|----------|
| 90%+ | 🌟 完美 | "太棒了！今天的任务全部完成！" |
| 60%-89% | 👍 不错 | "很好！继续加油！" |
| 30%-59% | 💪 努力 | "明天继续努力！" |
| <30% | 🌙 加油 | "辛苦了，明天加油！" |

## 微信/邮件通知配置

### Server酱（微信通知）

1. 访问 [Server酱官网](https://sct.ftqq.com/)
2. 注册并获取 SendKey
3. 在 GitHub 仓库添加 Secrets：
   - 名称：`SERVERCHAN_KEY`
   - 值：你的 SendKey

### 邮件通知

在 GitHub 仓库添加 Secrets：

| 名称 | 说明 |
|------|------|
| `EMAIL_ENABLED` | 设置为 `true` |
| `EMAIL_TO` | 接收邮箱地址 |

## GitHub Actions

- 每天 5:30（北京时间）自动发送学习任务
- 每天 17:30（北京时间）自动发送学习进度和奖励

可以在 GitHub Actions 页面手动触发：
1. 进入 Actions
2. 选择 "Daily Study Task & Progress"
3. 点击 "Run workflow"

## 进度文件

进度数据保存在 `docs/_progress.json`，格式如下：

```json
{
  "2024-01-15": {
    "tasks_completed": [1, 2],
    "tasks_total": 3,
    "completion_rate": 0.67,
    "note": "完成了前两个任务",
    "weekday": "周一"
  }
}
```
