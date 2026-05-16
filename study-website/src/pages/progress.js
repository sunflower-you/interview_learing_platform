import React, {useState, useEffect} from 'react';
import Layout from '@theme/Layout';

const initialProgress = {
  phase1: {total: 16, completed: 0},
  phase2: {total: 16, completed: 0},
  phase3: {total: 16, completed: 0},
  phase4: {total: 16, completed: 0},
};

const studyRecords = [
  {date: '2024-01-15', content: '完成 C++ 基础语法回顾', phase: 'phase1'},
  {date: '2024-01-16', content: '学习 C++ 智能指针', phase: 'phase1'},
  {date: '2024-01-17', content: '掌握 Python 类与装饰器', phase: 'phase1'},
];

export default function Progress() {
  const [progress, setProgress] = useState(initialProgress);
  const [total, setTotal] = useState(0);
  const [completed, setCompleted] = useState(0);

  useEffect(() => {
    // 实际项目中可以从API或本地存储获取进度
    const totalCount = Object.values(progress).reduce((sum, p) => sum + p.total, 0);
    const completedCount = Object.values(progress).reduce((sum, p) => sum + p.completed, 0);
    setTotal(totalCount);
    setCompleted(completedCount);
  }, [progress]);

  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <Layout title="学习进度">
      <div style={{maxWidth: '900px', margin: '0 auto', padding: '20px'}}>
        <h1>📊 学习进度总览</h1>

        {/* 总体进度 */}
        <div style={{
          background: '#f5f7fa',
          borderRadius: '12px',
          padding: '24px',
          marginBottom: '30px'
        }}>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
            <span style={{fontSize: '18px', fontWeight: 'bold'}}>总体进度</span>
            <span style={{fontSize: '18px', fontWeight: 'bold', color: '#0969da'}}>
              {completed} / {total} ({percentage}%)
            </span>
          </div>
          <div style={{
            background: '#e0e0e0',
            borderRadius: '8px',
            height: '16px',
            overflow: 'hidden'
          }}>
            <div style={{
              background: 'linear-gradient(90deg, #0969da, #1e8ff5)',
              height: '100%',
              width: `${percentage}%`,
              borderRadius: '8px',
              transition: 'width 0.3s ease'
            }} />
          </div>
        </div>

        {/* 各阶段进度 */}
        <h2>📚 各阶段进度</h2>
        <table style={{width: '100%', marginBottom: '30px'}}>
          <thead>
            <tr>
              <th>阶段</th>
              <th>内容</th>
              <th>进度</th>
              <th>完成度</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>第一阶段</td>
              <td>编程语言 (C/C++ & Python)</td>
              <td>{progress.phase1.completed}/{progress.phase1.total}</td>
              <td>
                <span style={{color: progress.phase1.completed > 0 ? '#1a7f37' : '#666'}}>
                  {Math.round((progress.phase1.completed / progress.phase1.total) * 100)}%
                </span>
              </td>
            </tr>
            <tr>
              <td>第二阶段</td>
              <td>编译器理论 (LLVM/MLIR)</td>
              <td>{progress.phase2.completed}/{progress.phase2.total}</td>
              <td>
                <span style={{color: progress.phase2.completed > 0 ? '#1a7f37' : '#666'}}>
                  {Math.round((progress.phase2.completed / progress.phase2.total) * 100)}%
                </span>
              </td>
            </tr>
            <tr>
              <td>第三阶段</td>
              <td>开源项目 (Triton/vLLM/SGLang)</td>
              <td>{progress.phase3.completed}/{progress.phase3.total}</td>
              <td>
                <span style={{color: progress.phase3.completed > 0 ? '#1a7f37' : '#666'}}>
                  {Math.round((progress.phase3.completed / progress.phase3.total) * 100)}%
                </span>
              </td>
            </tr>
            <tr>
              <td>第四阶段</td>
              <td>专项技能 (GPU/性能优化)</td>
              <td>{progress.phase4.completed}/{progress.phase4.total}</td>
              <td>
                <span style={{color: progress.phase4.completed > 0 ? '#1a7f37' : '#666'}}>
                  {Math.round((progress.phase4.completed / progress.phase4.total) * 100)}%
                </span>
              </td>
            </tr>
          </tbody>
        </table>

        {/* 学习记录 */}
        <h2>📝 近期学习记录</h2>
        <table style={{width: '100%'}}>
          <thead>
            <tr>
              <th>日期</th>
              <th>学习内容</th>
              <th>阶段</th>
            </tr>
          </thead>
          <tbody>
            {studyRecords.map((record, index) => (
              <tr key={index}>
                <td>{record.date}</td>
                <td>{record.content}</td>
                <td>
                  <span style={{
                    background: '#e8f4fd',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px'
                  }}>
                    {record.phase === 'phase1' ? '第一阶段' :
                     record.phase === 'phase2' ? '第二阶段' :
                     record.phase === 'phase3' ? '第三阶段' : '第四阶段'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
