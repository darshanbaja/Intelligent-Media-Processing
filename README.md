# 🖼️ AI Image Processing System

An AI-powered image processing system built with **Node.js, Express, React, MongoDB Atlas, Redis, BullMQ, Docker, OCR, and Sharp**. The application processes uploaded images asynchronously and provides metadata extraction, OCR, blur detection, brightness analysis, duplicate detection, and an overall quality score.

---

## ✨ Features

- 📤 Upload image files
- 📄 OCR (Optical Character Recognition)
- 📷 Image metadata extraction
- 🌫 Blur detection
- ☀️ Brightness analysis
- 🔍 Duplicate image detection
- ⭐ Image quality score calculation
- ⚡ Asynchronous image processing using BullMQ
- 📊 Real-time processing status updates
- 🐳 Dockerized full-stack application

---

## Live Demo

🌐 Frontend: https://intelligent-media-processing-frontend-syck.onrender.com

⚙️ Backend API: https://intelligent-media-processing-65w5.onrender.com

---

## 📸 Application Screenshots

### 🏠 Home Page

<p align="center">
  <img src="screenshots/home.png" width="900">
</p>

---

### 📤 Upload Image

<p align="center">
  <img src="screenshots/upload.png" width="900">
</p>

---

### 📊 Processing Result

<p align="center">
  <img src="screenshots/result.png" width="900">
</p>

---

### 🐳 Running with Docker Compose

<p align="center">
  <img src="screenshots/docker.png" width="900">
</p>

---

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- Axios
- CSS

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas
- Mongoose

### Queue & Cache
- Redis
- BullMQ

### Image Processing
- Sharp
- Tesseract OCR

### DevOps
- Docker
- Docker Compose

---

# 📁 Project Structure

```text
Intelligent-Media-Processing/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── workers/
│   │   └── server.js
│   ├── Dockerfile
│   ├── .dockerignore
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   ├── .dockerignore
│   └── package.json
│
├── docker-compose.yml
├── README.md
└── .gitignore
```

---

# ⚙️ Prerequisites

Install the following before running the project.

- Node.js
- Docker Desktop
- MongoDB Atlas Account

-------------------------------------------------------------------

# 🚀 Installation (Without Docker)

## Clone Repository

```bash
git clone https://github.com/darshanbaja/Intelligent-Media-Processing.git
cd Intelligent-Media-Processing
```

---

## Backend

```bash
cd backend
npm install
```

Create `.env`

```env
PORT=5000

MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING

REDIS_HOST=127.0.0.1
REDIS_PORT=6379
```

Start backend

```bash
npm start
```

---

## Worker

Open another terminal.

```bash
cd backend

node src/workers/imageWorker.js
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## Redis

Run Redis locally before starting the backend.

----------------------------------------------------------------
----------------------------------------------------------------

# 🐳 Docker Setup

## Build and Start

```bash
docker compose up --build
```

---

## Stop Containers

```bash
docker compose down
```

---

## Services

| Service | Port |
|----------|------|
| Frontend | 5173 |
| Backend | 5000 |
| Redis | 6379 |

The Docker setup automatically starts:

- Frontend
- Backend
- BullMQ Worker
- Redis

MongoDB is connected through MongoDB Atlas.

---

# 📡 API Endpoints

## Upload Image

```
POST /api/images/upload
```

---

## Get Image Status

```
GET /api/images/status/:imageId
```

---

# 🔄 Processing Pipeline

```
Upload Image
      │
      ▼
Backend API
      │
      ▼
BullMQ Queue
      │
      ▼
Worker
      │
      ├── Metadata Extraction
      ├── OCR
      ├── Blur Detection
      ├── Brightness Analysis
      ├── Duplicate Detection
      └── Quality Score
      │
      ▼
MongoDB
      │
      ▼
Frontend
```

---

# 📊 Analysis Performed

Each uploaded image is analyzed for:

- Image Metadata
- OCR Text
- Blur Detection
- Brightness Status
- Duplicate Detection
- Image Quality Score

---

## Assumptions

- The application accepts valid image files (e.g., JPG, JPEG, PNG) for processing.
- MongoDB Atlas and Redis services are available and properly configured.
- Image processing is performed asynchronously using BullMQ, so results are not available immediately after upload.
- OCR accuracy depends on the quality, resolution, and readability of the uploaded image.
- Duplicate detection is based on the implemented comparison logic and may not detect every visually similar image.
- The deployed application may take a few seconds to respond if the hosting service is waking up after a period of inactivity (cold start on Render).

---

# 🌟 Future Improvements

- User Authentication
- Drag & Drop Upload
- Batch Image Processing
- Image Compression
- AI Object Detection
- Face Detection
- Cloud Storage Integration
- Processing Dashboard
- Email Notifications

---

# 👨‍💻 Author

Darshan

Computer Science Engineering Student

---
