#!/usr/bin/env python3
"""
学习进度追踪脚本
用于记录每日学习完成情况

使用方法:
    python progress_tracker.py --date 2024-01-15 --tasks "1,2,3" --note "今天完成了..."
    python progress_tracker.py --today --tasks "1,2" --note "完成前两个任务"
"""

import json
import os
import argparse
import random
from datetime import datetime, timedelta
from pathlib import Path

# 进度记录文件
PROGRESS_FILE = Path(__file__).parent / "docs" / "_progress.json"

# 每日任务模板
DAILY_TASKS = {
    0: [  # 周一
        "C++: 复习static/virtual/delete关键字",
        "Python: 练习类与继承",
        "复习: 完成上周学习笔记整理"
    ],
    1: [  # 周二
        "C++: 学习move语义与完美转发",
        "Python: 掌握装饰器高级用法",
        "实践: 编写一个简单的回调函数示例"
    ],
    2: [  # 周三
        "C++: 深入理解智能指针",
        "Python: 学习contextlib上下文管理器",
        "项目: 整理第一阶段代码示例"
    ],
    3: [  # 周四
        "C++: STL容器深入学习",
        "Python: 掌握collections库",
        "实践: 实现一个简单的内存分配器"
    ],
    4: [  # 周五
        "C++: 线程与并发基础",
        "Python: 常用第三方库学习",
        "复习: 本周学习内容总结"
    ],
    5: [  # 周六
        "实战项目: 完成一个完整的小项目",
        "复习: 整理本周学习笔记",
        "预习: 预览下一阶段内容"
    ],
    6: [  # 周日
        "休息/复盘: 回顾本周学习内容",
        "预习: 了解LLVM/MLIR基础",
        "规划: 制定下周学习计划"
    ]
}

def load_progress():
    """加载进度记录"""
    if PROGRESS_FILE.exists():
        with open(PROGRESS_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    return {}

def save_progress(data):
    """保存进度记录"""
    PROGRESS_FILE.parent.mkdir(parents=True, exist_ok=True)
    with open(PROGRESS_FILE, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

def record_progress(date, tasks_completed, note=""):
    """记录每日进度"""
    data = load_progress()

    weekday = datetime.strptime(date, "%Y-%m-%d").weekday()
    all_tasks = DAILY_TASKS[weekday]

    # 计算完成率
    total_tasks = len(all_tasks)
    completed_tasks = len(tasks_completed) if tasks_completed else 0
    completion_rate = completed_tasks / total_tasks if total_tasks > 0 else 0

    data[date] = {
        "tasks_completed": tasks_completed or [],
        "tasks_total": total_tasks,
        "completion_rate": completion_rate,
        "note": note,
        "weekday": ["周一", "周二", "周三", "周四", "周五", "周六", "周日"][weekday]
    }

    save_progress(data)
    return completion_rate

def show_today_tasks():
    """显示今日任务"""
    today = datetime.now()
    weekday = today.weekday()
    day_name = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"][weekday]

    print(f"\n📅 今天是 {today.strftime('%Y-%m-%d')} {day_name}")
    print("\n📋 今日任务清单：")
    print("-" * 40)
    for i, task in enumerate(DAILY_TASKS[weekday], 1):
        print(f"  {i}. {task}")
    print("-" * 40)

def show_progress(date=None):
    """显示进度"""
    if date is None:
        date = datetime.now().strftime("%Y-%m-%d")

    data = load_progress()

    if date in data:
        record = data[date]
        print(f"\n📊 {date} 学习记录")
        print(f"完成进度: {record['completion_rate']*100:.0f}% ({record['tasks_completed']}/{record['tasks_total']})")
        if record.get('note'):
            print(f"备注: {record['note']}")
    else:
        print(f"\n暂无 {date} 的记录")

def show_week_summary():
    """显示本周汇总"""
    data = load_progress()
    today = datetime.now()
    week_start = today - timedelta(days=today.weekday())
    week_end = week_start + timedelta(days=6)

    print(f"\n📈 本周 ({week_start.strftime('%m-%d')} ~ {week_end.strftime('%m-%d')}) 汇总")
    print("-" * 40)

    total_rate = 0
    days_recorded = 0

    for i in range(7):
        day = week_start + timedelta(days=i)
        date_str = day.strftime("%Y-%m-%d")

        if date_str in data:
            rate = data[date_str]['completion_rate']
            total_rate += rate
            days_recorded += 1
            bar = "█" * int(rate * 10) + "░" * (10 - int(rate * 10))
            print(f"{day.strftime('%m-%d')} ({['一','二','三','四','五','六','日'][day.weekday()]}): {bar} {rate*100:.0f}%")

    if days_recorded > 0:
        avg = total_rate / days_recorded
        print(f"\n📊 本周平均完成率: {avg*100:.1f}%")

def main():
    parser = argparse.ArgumentParser(description="学习进度追踪工具")
    parser.add_argument("--today", action="store_true", help="显示今日任务")
    parser.add_argument("--date", type=str, help="指定日期 (YYYY-MM-DD)")
    parser.add_argument("--tasks", type=str, help="完成的任务编号，逗号分隔，如: 1,2,3")
    parser.add_argument("--note", type=str, default="", help="备注")
    parser.add_argument("--show", type=str, nargs="?", const="today", help="显示进度")
    parser.add_argument("--week", action="store_true", help="显示本周汇总")

    args = parser.parse_args()

    # 处理 --today 参数作为日期
    if args.today:
        from datetime import date
        args.date = date.today().strftime("%Y-%m-%d")

    if args.date and args.tasks:
        # 记录进度
        tasks = [int(t.strip()) for t in args.tasks.split(",")]
        rate = record_progress(args.date, tasks, args.note)

        # 奖励语录库
        rewards = {
            "excellent": [
                "🌟 太棒了！今天的任务全部完成，你就是最棒的！",
                "🏆 完美收官！你的努力一定会有回报的！",
                "💪 优秀！每一个不曾起舞的日子都是对生命的辜负！",
                "🎉 今日MVP！学习效率爆棚！",
                "⭐️ 你今天的努力，是明天的成功！"
            ],
            "good": [
                "👏 很好！今天完成了大部分任务，继续保持！",
                "👍 不错！进步一点点也是进步！",
                "💪 坚持就是胜利，明天继续加油！",
                "🌱 每天进步一点点，积少成多！",
                "✨ 有付出就有收获，继续保持！"
            ],
            "normal": [
                "💪 开始就是成功的一半，明天继续努力！",
                "🌟 没关系，今天只是开始，明天会更好！",
                "☕ 休息是为了走更远的路，明天加油！",
                "🌈 每一天都是新的开始，相信自己！",
                "💫 明天又是新的一天，继续前进！"
            ],
            "none": [
                "🌙 今天辛苦了，明天又是新的一天！",
                "💪 没关系，调整状态，明天重新开始！",
                "☀️ 睡个好觉，明天又是元气满满的一天！",
                "🌟 给自己一个放松的机会，明天继续！",
                "💫 加油！Every day is a new opportunity!"
            ]
        }

        # 根据完成率显示奖励
        if rate >= 0.9:
            reward = random.choice(rewards["excellent"])
        elif rate >= 0.6:
            reward = random.choice(rewards["good"])
        elif rate >= 0.3:
            reward = random.choice(rewards["normal"])
        else:
            reward = random.choice(rewards["none"])

        print(f"\n📊 今日完成率: {rate*100:.0f}%")
        print(f"\n🎁 {reward}")

    elif args.show:
        show_progress(args.show if args.show != "today" else None)

    elif args.week:
        show_week_summary()

    else:
        show_today_tasks()

if __name__ == "__main__":
    main()
