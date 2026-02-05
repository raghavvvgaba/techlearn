# TechLearn - Educational Platform

A full-stack educational platform built with React (frontend) and Express.js (backend) with MongoDB database.

## Project Structure

```
techlearn/
├── frontend/          # React frontend application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API service layer
│   │   └── lib/           # Utility functions
│   ├── public/            # Static assets
│   └── package.json       # Frontend dependencies
├── backend/           # Express.js backend API
│   ├── config/           # Database configuration
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── server.js         # Entry point
│   └── package.json      # Backend dependencies
└── README.md
```

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (cloud instance or local installation)
- npm or yarn

## Setup Instructions

### 1. Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

4. Update the `.env` file with your MongoDB connection string:
```env
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/techlearn
PORT=5000
```

5. Start the backend server:
```bash
npm run dev
```

The backend API will be available at `http://localhost:5000`

### 2. Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Create a `.env` file in the frontend directory:
```bash
cp .env.example .env
```

4. Update the `.env` file if needed (default should work):
```env
VITE_API_URL=http://localhost:5000
```

5. Start the frontend development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173` (or another port if 5173 is in use)

## API Endpoints

### Courses

- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get a specific course by ID
- `POST /api/courses` - Create a new course

### Sections

- `GET /api/courses/:courseId/sections` - Get all sections for a course
- `GET /api/courses/:courseId/sections/:sectionId` - Get a specific section
- `POST /api/courses/:courseId/sections` - Add a section to a course

### Health Check

- `GET /api/health` - Check if the server is running

## Data Models

### Course Model

```javascript
{
  title: String,
  description: String,
  sections: [{ type: ObjectId, ref: 'Section' }],
  metadata: {
    duration: String,
    level: String, // 'beginner' | 'intermediate' | 'advanced'
    category: String,
    tags: [String]
  }
}
```

### Section Model

```javascript
{
  title: String,
  content: {
    history: String,
    features: [String],
    setup: {
      instructions: String,
      codeExamples: [String],
      links: [String]
    }
  },
  order: Number
}
```

## Adding Course Content

You'll need to add course content to MongoDB. Here's how:

### Option 1: Using MongoDB Shell/Compass

1. Connect to your MongoDB database
2. Create a course document with sections
3. Make sure sections have proper order numbers

### Option 2: Using the API

You can use the POST endpoints to create courses and sections:

```bash
# Create a course
curl -X POST http://localhost:5000/api/courses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Python Programming",
    "description": "Learn Python from scratch",
    "metadata": {
      "level": "beginner",
      "category": "Programming",
      "tags": ["python", "programming"]
    }
  }'

# Add a section to the course
curl -X POST http://localhost:5000/api/courses/{courseId}/sections \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Introduction To Python",
    "order": 1,
    "content": {
      "history": "Python is a high-level programming language...",
      "features": [
        "Easy to learn",
        "Versatile and powerful"
      ],
      "setup": {
        "instructions": "Install Python from python.org",
        "codeExamples": ["print('Hello World')"],
        "links": ["https://www.python.org"]
      }
    }
  }'
```

## Development

### Backend Development

- Entry point: `backend/server.js`
- Models: `backend/models/`
- Routes: `backend/routes/`
- Database config: `backend/config/db.js`

To restart the backend server automatically during development, use:
```bash
npm run dev
```

### Frontend Development

- Entry point: `frontend/src/main.tsx`
- Main component: `frontend/src/App.tsx`
- API service: `frontend/src/services/api.ts`
- Components: `frontend/src/components/`

The frontend uses Vite for hot module replacement during development.

## Troubleshooting

### Backend connection issues

1. Make sure MongoDB is running and accessible
2. Check your `.env` file has the correct connection string
3. Ensure the backend server is running on port 5000
4. Check browser console for CORS errors

### Frontend not loading data

1. Make sure the backend server is running
2. Check the frontend `.env` file has the correct API URL
3. Open browser DevTools and check the Network tab for failed requests
4. Verify the API endpoint is accessible: `curl http://localhost:5000/api/health`

### MongoDB Connection Issues

1. Verify your MongoDB connection string is correct
2. If using MongoDB Atlas, make sure your IP is whitelisted
3. Check database user has correct permissions
4. Ensure the database name in connection string matches

## Production Deployment

### Backend

1. Set `NODE_ENV=production` in environment variables
2. Use a production MongoDB instance (not local)
3. Consider using a process manager like PM2
4. Implement proper error handling and logging

### Frontend

1. Build the frontend: `npm run build`
2. Serve the `dist/` folder using a web server
3. Update `VITE_API_URL` to point to production backend

## License

ISC
