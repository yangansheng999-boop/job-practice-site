# 个人求职刷题网页

一个面向应届生求职复习的刷题 demo，使用 Next.js + TypeScript + Tailwind CSS 构建。

## 功能

- 首页展示刷题分类：SQL、数据分析基础、产品/运营分析、广告投放与增长、AI相关、综合笔试
- 分类刷题页每次显示一道题
- 支持选择题和简答题
- 选择题提交后自动判断对错，并显示答案解析
- 简答题可以先查看答案解析，再手动标记答对或答错
- 答错的题会保存到浏览器 localStorage
- 错题本支持查看、移除单题、清空全部错题

## 本地运行

```bash
npm install
npm run dev
```

Windows PowerShell 如果需要使用 `npm.cmd`，可以运行：

```powershell
npm.cmd install
npm.cmd run dev
```

然后打开浏览器访问：

```text
http://localhost:3000
```

## 本地构建检查

```bash
npm run build
```

Windows PowerShell：

```powershell
npm.cmd run build
```

## 添加新题目

题库在 `lib/questions.ts`。在 `questions` 数组中照着已有格式新增即可：

```ts
{
  id: "sql-003",
  category: "sql",
  type: "single-choice",
  question: "题目内容",
  options: ["A", "B", "C", "D"],
  answer: "B",
  explanation: "这里写详细解析。",
  tags: ["标签1", "标签2"]
}
```

简答题可以这样写：

```ts
{
  id: "data-003",
  category: "data-analysis",
  type: "short-answer",
  question: "题目内容",
  answer: "参考答案",
  explanation: "这里写详细解析。",
  tags: ["标签1"]
}
```

## 部署说明

这个项目不需要数据库和登录功能，可以直接部署到 Vercel。错题本数据保存在每个用户自己的浏览器 localStorage 中。
