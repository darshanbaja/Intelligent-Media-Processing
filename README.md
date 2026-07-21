# AI Image Processing System

An AI-powered image processing application that performs intelligent analysis on uploaded images using OCR, metadata extraction, blur detection, brightness analysis, duplicate detection, and image quality evaluation. The application processes images asynchronously using BullMQ and Redis.

## Features

- Upload image files
- Asynchronous image processing with BullMQ
- OCR (Optical Character Recognition) using Tesseract.js
- Image metadata extraction using Sharp
- Blur detection
- Brightness analysis
- Duplicate image detection
- Image quality score calculation
- Processing status tracking
- MongoDB storage for processed image data

## Tech Stack

### Frontend
- React
- Vite
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- BullMQ
- Redis
- Sharp
- Tesseract.js

## Project Structure

```
Intelligent-Media-Processing
│
├── backend
│   ├── src
│   ├── uploads
│   ├── package.json
│   └── .env.example
│
├── frontend
│   ├── src
│   └── package.json
│
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Backend

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend server:

```bash
npm run dev
```

### 3. Start Redis

Ensure Redis is running locally on port 6379.

### 4. Start Worker

```bash
node src/workers/imageWorker.js
```

### 5. Frontend

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

### Upload Image

```
POST /api/images/upload
```

### Check Processing Status

```
GET /api/images/status/:imageId
```

## Image Processing Pipeline

1. Upload image
2. Store image
3. Queue processing job
4. Worker processes image
5. Extract metadata
6. Perform OCR
7. Detect blur
8. Analyze brightness
9. Detect duplicates
10. Calculate quality score
11. Store results in MongoDB
12. Return processing status

## Sample Output

The application returns:

- Image Metadata
- OCR Extracted Text
- Blur Detection Result
- Brightness Analysis
- Duplicate Detection
- Image Quality Score

## Future Improvements

- Face detection
- Object detection
- Image classification
- Cloud storage integration
- User authentication
- Batch image processing

## Author

Darshan