# Note-Taking App API Documentation

## Base URL
```
http://localhost:3001/api
```

## Authentication
The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Endpoints

### User Registration
**POST** `/users`

Create a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe" // optional
}
```

**Response (201):**
```json
{
  "message": "User created successfully",
  "user": {
    "id": "user-id",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2023-01-01T00:00:00.000Z"
  },
  "token": "jwt-token"
}
```

### User Login
**POST** `/login`

Authenticate a user and receive a JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "user": {
    "id": "user-id",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2023-01-01T00:00:00.000Z"
  },
  "token": "jwt-token"
}
```

### Create Note
**POST** `/notes`

Create a new note. Requires authentication.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "My Note Title",
  "content": "Note content here..." // optional
}
```

**Response (201):**
```json
{
  "message": "Note created successfully",
  "note": {
    "id": "note-id",
    "title": "My Note Title",
    "content": "Note content here...",
    "userId": "user-id",
    "createdAt": "2023-01-01T00:00:00.000Z",
    "updatedAt": "2023-01-01T00:00:00.000Z",
    "user": {
      "id": "user-id",
      "email": "user@example.com",
      "name": "John Doe"
    }
  }
}
```

### Get All Notes
**GET** `/notes`

Get all notes for the authenticated user.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "notes": [
    {
      "id": "note-id",
      "title": "My Note Title",
      "content": "Note content here...",
      "userId": "user-id",
      "createdAt": "2023-01-01T00:00:00.000Z",
      "updatedAt": "2023-01-01T00:00:00.000Z",
      "user": {
        "id": "user-id",
        "email": "user@example.com",
        "name": "John Doe"
      }
    }
  ],
  "count": 1
}
```

### Get Note by ID
**GET** `/notes/:id`

Get a specific note by ID. Users can only access their own notes.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "note": {
    "id": "note-id",
    "title": "My Note Title",
    "content": "Note content here...",
    "userId": "user-id",
    "createdAt": "2023-01-01T00:00:00.000Z",
    "updatedAt": "2023-01-01T00:00:00.000Z",
    "user": {
      "id": "user-id",
      "email": "user@example.com",
      "name": "John Doe"
    }
  }
}
```

### Update Note
**PATCH** `/notes/:id`

Update a specific note. Users can only update their own notes.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "Updated Title", // optional
  "content": "Updated content..." // optional
}
```

**Response (200):**
```json
{
  "message": "Note updated successfully",
  "note": {
    "id": "note-id",
    "title": "Updated Title",
    "content": "Updated content...",
    "userId": "user-id",
    "createdAt": "2023-01-01T00:00:00.000Z",
    "updatedAt": "2023-01-01T01:00:00.000Z",
    "user": {
      "id": "user-id",
      "email": "user@example.com",
      "name": "John Doe"
    }
  }
}
```

### Delete Note
**DELETE** `/notes/:id`

Delete a specific note. Users can only delete their own notes.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "message": "Note deleted successfully"
}
```

## Error Responses

### Validation Error (400)
```json
{
  "error": "Validation error message"
}
```

### Unauthorized (401)
```json
{
  "error": "Access token required"
}
```

### Forbidden (403)
```json
{
  "error": "Invalid or expired token"
}
```

### Not Found (404)
```json
{
  "error": "Note not found"
}
```

### Conflict (409)
```json
{
  "error": "User with this email already exists"
}
```

### Internal Server Error (500)
```json
{
  "error": "Internal server error"
}
```

## Health Check
**GET** `/health`

Check if the API is running.

**Response (200):**
```json
{
  "status": "OK",
  "timestamp": "2023-01-01T00:00:00.000Z",
  "environment": "development"
}
```
