# 📊 AI PPT Generator (Fullstack Project)

An end-to-end AI-powered presentation generation system that transforms a simple topic into a fully structured PowerPoint file.

---

## 🚀 Overview

This system enables users to:

1. Input a topic
2. Receive multiple AI-generated outlines
3. Select a preferred outline
4. Generate full presentation content
5. Convert structured JSON into a `.pptx` file

---

## 🧠 Core Workflow

```
User Input Topic
        ↓
AI generates multiple outlines
        ↓
User selects outline
        ↓
AI generates detailed content (JSON)
        ↓
Adapter converts JSON → pptxgenjs format
        ↓
Generate PPTX file
```

---

## 🏗️ Tech Stack

### Backend

* Node.js + TypeScript
* Express 5
* better-sqlite3
* Zod
* JWT
* bcrypt (mock openid)
* OpenAI SDK

### Frontend (Planned)

* WeChat Mini Program
* React Native

---

## 🔐 Authentication

⚠️ WeChat is not yet integrated.

* bcrypt is used to generate mock openid
* Stored in SQLite
* JWT (accessToken + refreshToken)
* User quota system

---

## ✨ Features

✅ AI topic → outline generation
✅ AI outline → PPT JSON generation
✅ JWT authentication
✅ Layered backend architecture

🚧 In Progress:

* PPT JSON schema optimization
* PPTX generation

---

## 📦 Project Structure

```
ppt-backend/
├── config/env
├── controllers
├── routes
├── services
├── repos
├── db
├── utils
├── types
├── app.ts
└── server.ts
```

---

## 🛠️ Scripts

```bash
yarn dev
yarn build
yarn start
```

---

## 📡 API Design

* POST `/ppt/synopsis` → Generate outline directions
* POST `/ppt/generate` → Generate PPT JSON

---

## 📡 API Examples

### 1. Generate Outline Directions

**POST /ppt/synopsis**

#### curl

```bash
curl -X POST http://localhost:3000/ppt/synopsis \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "AI in Education"
  }'
```

#### Success Response

```json
{
  "code": 0,
  "data": [
    "Impact of AI on modern education systems",
    "Opportunities and challenges of AI in classrooms",
    "Future trends of AI-driven learning",
    "Case studies of AI in education"
  ],
  "message": "success"
}
```

#### Error Response

```json
{
  "code": 500,
  "message": "Topic is required and must be a non-empty string"
}
```

---

### 2. Generate PPT JSON from Outline

**POST /ppt/generate**

#### curl

```bash
curl -X POST http://localhost:3000/ppt/generate \
  -H "Content-Type: application/json" \
  -d '{
    "outline": "Impact of AI on modern education systems"
  }'
```

#### Success Response

```json
{
  "code": 0,
  "data": {
    "title": "AI in Education",
    "slides": [
      {
        "title": "AI in Education",
        "items": ["Overview of AI impact"]
      },
      {
        "title": "Current Applications",
        "items": ["Personalized learning", "Automated grading"]
      },
      {
        "title": "Challenges",
        "items": ["Data privacy", "Implementation cost"]
      }
    ]
  },
  "message": "success"
}
```

#### Error Response

```json
{
  "code": 500,
  "message": "Outline is required and must be a non-empty string"
}
```

---

## 💡 Architecture Design

* Controller → Service → Repo
* AI logic separated from business logic
* JSON as the contract between AI and PPT engine

---

## 🎯 Vision

* AI PPT SaaS
* Template system
* Multi-language support
* Cross-platform apps

---

# 📊 中文说明

## 项目简介

输入主题 → AI生成 → 输出PPT 的全栈系统

---

## API 设计

* POST `/ppt/synopsis`：生成大纲方向
* POST `/ppt/generate`：生成PPT JSON

---

## API 示例

### 生成大纲

```bash
curl -X POST http://localhost:3000/ppt/synopsis \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "人工智能教育"
  }'
```

成功返回：

```json
{
  "code": 0,
  "data": [
    "AI对教育的影响",
    "课堂中的AI应用",
    "未来发展趋势"
  ]
}
```

错误返回：

```json
{
  "code": 500,
  "message": "Topic is required and must be a non-empty string"
}
```

---

### 生成PPT JSON

```bash
curl -X POST http://localhost:3000/ppt/generate \
  -H "Content-Type: application/json" \
  -d '{
    "outline": "AI对教育的影响"
  }'
```

成功返回：

```json
{
  "code": 0,
  "data": {
    "title": "人工智能教育",
    "slides": [
      {
        "title": "引言",
        "items": ["AI正在改变教育"]
      }
    ]
  }
}
```

错误返回：

```json
{
  "code": 500,
  "message": "Outline is required and must be a non-empty string"
}
```

---

## 设计思想

* 分层架构（Controller / Service / Repo）
* 高内聚低耦合
* AI 与渲染解耦
* JSON 作为核心协议

---

## 项目目标

* AI PPT SaaS
* 模板系统
* 商业化能力
* 多端统一（小程序 + App）
