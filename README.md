# Umoja Community API — MongoDB Assignment

## Requirements
- Node.js 20+
- MongoDB running locally, or a MongoDB Atlas connection string
- npm

## Install and run
```bash
npm install
# Optional: set MONGODB_URI to your MongoDB connection string
npm run start:dev
```
Default database: `mongodb://127.0.0.1:27017/umoja-community`
API base URL: `http://localhost:3000/api`

## API routes

### Create user
`POST /api/users`
```json
{
  "fullName": "Amina Hassan",
  "email": "amina@example.com",
  "profile": {
    "firstName": "Amina",
    "lastName": "Hassan",
    "bio": "Software developer",
    "location": "Nairobi"
  },
  "skills": ["HTML", "CSS", "JavaScript"]
}
```
No password field is accepted or stored.

### Get user
`GET /api/users/:id`

### Create community
`POST /api/communities`
```json
{
  "name": "Dadaab Developers",
  "description": "A community for people learning software development.",
  "type": "professional",
  "userId": "PUT_A_REAL_USER_OBJECT_ID_HERE"
}
```
The API generates a URL-friendly unique slug from the name and automatically creates an `admin` membership for the creator.

### List and search communities
- `GET /api/communities`
- `GET /api/communities?search=developers`

### Get community
`GET /api/communities/:id`

### Join a community
`POST /api/communities/:id/members`
```json
{ "userId": "PUT_A_REAL_USER_OBJECT_ID_HERE" }
```
The compound unique index prevents the same user joining the same community more than once.

## Validation and errors
- All request bodies have DTO validation; unknown fields are rejected.
- Invalid MongoDB ObjectIds return HTTP 400.
- Missing users/communities return HTTP 404.
- MongoDB duplicate-key errors (code 11000), including duplicate emails, slugs, and memberships, return HTTP 409.
- No password or sign-in functionality is included.

## Useful checks
```bash
npm run build
npm test
```
