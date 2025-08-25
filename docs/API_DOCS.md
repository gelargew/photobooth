# API Documentation

## POST `/api/photo/create`

**Content-Type:** `multipart/form-data`
**Authentication:** API Key required in `x-api-key` header or `Authorization: Bearer {key}`

**Fields:**
- `file` (required): Image file
- `frame` (optional): String
- `iconData` (optional): JSON string `[{x: number, y: number, iconId: number}]`

**Response:**

**Success (201):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "filename": "photobooth/1234567890-example.jpg",
    "originalName": "example.jpg",
    "gcsUrl": "https://storage.googleapis.com/bucket/photobooth/1234567890-example.jpg",
    "frame": "frame-name",
    "iconData": [
      {
        "id": 1,
        "x": 100,
        "y": 200,
        "photoId": 1,
        "iconId": 1
      }
    ],
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error (400/500):**
```json
{
  "error": "Error message",
  "details": "Additional details"
}
```

## POST `/api/photo-draft/create`

**Content-Type:** `multipart/form-data`
**Authentication:** API Key required in `x-api-key` header or `Authorization: Bearer {key}`

**Fields:**
- `file` (required): Image file

**Response:**

**Success (201):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "url": "https://storage.googleapis.com/bucket/photobooth/1234567890-example.jpg",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error (400/500):**
```json
{
  "error": "Error message"
}
```