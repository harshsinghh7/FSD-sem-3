# Student REST API

A simple REST API built using Node.js, Express.js, MongoDB and Mongoose.

## Features
- Add a student
- Retrieve all students
- Update a student by ID
- Delete a student by ID

## Technologies
- Node.js
- Express.js
- MongoDB
- Mongoose

## Requirements
- Node.js and npm
- MongoDB Community Server running locally

## Installation
1. Clone this repository:
   git clone https://github.com/harshsinghh7/FSD-sem-3.git
2. Open the project folder:
   cd EX9/student-api
3. Install dependencies:
   npm install
4. Start the application:
   npm run dev

The API runs at http://localhost:3000.

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| POST | /students | Add a student |
| GET | /students | Get all students |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

## Sample POST Body
```json
{
  "name": "Ananya Sharma",
  "age": 21,
  "course": "B.Tech CSE",
  "email": "ananya@example.com"
}
```

## Database
The application uses the local MongoDB database `studentDB`.
Default connection string:
`mongodb://127.0.0.1:27017/studentDB`

## Author
Harsh Singh (`harshsinghh7`)
