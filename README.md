# Portfolio Blog

A full-stack portfolio and blog application with a React frontend and Flask backend.

## Features

- Blog post management with full CRUD operations
- Portfolio showcase section
- User authentication system
- Markdown support for blog content
- Responsive design
- RESTful API architecture

## Technology Stack

### Frontend
- React 18.2
- React Router 6.20 for navigation
- Marked 11.0 for Markdown rendering

### Backend
- Flask 3.0 web framework
- Flask-CORS for cross-origin resource sharing
- SQLite database for data persistence

## Project Structure

```
portfolio-blog/
├── backend/
│   ├── app.py              # Flask application with API endpoints
│   ├── database.py         # Database initialization and connection
│   ├── requirements.txt    # Python dependencies
│   └── blog.db            # SQLite database
├── frontend/
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── Admin.js
│   │   │   ├── Blog.js
│   │   │   ├── BlogPost.js
│   │   │   ├── Login.js
│   │   │   └── Portfolio.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Installation

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. The database will be initialized automatically on first run.

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Running the Backend

From the backend directory:
```bash
cd backend
source venv/bin/activate  # On Windows: venv\Scripts\activate
python app.py
```

The backend server will run on http://localhost:5000

### Running the Frontend

From the frontend directory:
```bash
cd frontend
npm start
```

The frontend application will run on http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/login` - User login

### Blog Posts
- `GET /api/posts` - Retrieve all blog posts
- `GET /api/posts/<id>` - Retrieve a specific blog post
- `POST /api/posts` - Create a new blog post
- `PUT /api/posts/<id>` - Update an existing blog post
- `DELETE /api/posts/<id>` - Delete a blog post

## Default Credentials

Username: `admin`

## Development Notes

- The application uses Flask's debug mode for development
- CORS is enabled to allow communication between frontend and backend
- The database file `blog.db` is created in the project root
- JWT authentication is planned for future implementation

## Future Improvements

- Implement JWT authentication for secure API access
- Add user registration functionality
- Implement post categories and tags
- Add search functionality
- Deploy to production environment
