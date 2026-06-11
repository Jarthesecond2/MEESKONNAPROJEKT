# Author and Book API

Simple REST API for managing authors and books.

## Project Description

This is a simple web application that manages Authors and Books. Each author can have multiple books. It uses Express.js backend with Sequelize ORM and SQLite database.

## Purpose

The project demonstrates how to build a REST API following MVC architecture with ORM, testing, and API documentation.

## Tech Stack

- **Backend**: Express.js
- **ORM**: Sequelize  
- **Database**: SQLite
- **Testing**: Jest + Supertest
- **API Docs**: Swagger/OpenAPI

## Project Structure

```
project/
├── controllers/       - Handle HTTP requests
├── models/            - Database models (Author, Book)
├── routes/            - API endpoints
├── tests/             - Unit and integration tests
├── config/            - Database configuration
├── middleware/        - Error handling
├── swagger/           - Swagger documentation
├── server.js          - Main server file
└── package.json       - Dependencies
```

## MVC Architecture

### Model
- `Author.js` - Author model with name field
- `Book.js` - Book model with title, price, authorId
- Uses Sequelize ORM to define database models

### View  
- REST API returns JSON responses
- Swagger UI provides documentation

### Controller
- `AuthorController.js` - Handles author requests
- `BookController.js` - Handles book requests
- Controllers get data from models and return JSON

## Data Model

### Author
- id (integer, primary key)
- name (string, required)

### Book
- id (integer, primary key)
- title (string, required)
- price (float, required, > 0)
- authorId (integer, foreign key)

### Relationship
```
Author (1) ─────→ (Many) Book
```

One author can have many books.

## API Endpoints

### Authors
- `GET /authors` - Get all authors
- `GET /authors/:id` - Get author by ID
- `POST /authors` - Create new author
- `PUT /authors/:id` - Update author
- `DELETE /authors/:id` - Delete author

### Books
- `GET /books` - Get all books
- `GET /books/:id` - Get book by ID
- `POST /books` - Create new book (must have valid authorId, price > 0)
- `PUT /books/:id` - Update book
- `DELETE /books/:id` - Delete book

## Business Rules

- Book price must be greater than 0
- Every book must belong to an existing author
- Deleting an author also deletes their books

## How to Run

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

Server runs on `http://localhost:3000`

3. View Swagger documentation:
```
http://localhost:3000/api-docs
```

## Environment Variables

Create `.env` file (copy from `.env.example`):
```
PORT=3000
NODE_ENV=development
DB_PATH=./database.sqlite
```

## Running Tests

Run all tests:
```bash
npm test
```

Watch mode:
```bash
npm run test:watch
```

### Test Files

**Unit Tests** - Test individual functions:
- `tests/author.test.js` - Author CRUD operations
- `tests/book.test.js` - Book CRUD and business rules

**Integration Tests** - Test HTTP flows:
- `tests/integration.test.js` - Full API endpoint tests

### Test Scenarios

1. **POST → GET**: Create author, retrieve it
2. **POST → PUT → GET**: Create author, update it, retrieve it
3. **POST → DELETE → GET**: Create author, delete it, verify it's gone
4. **Error Handling**: Test 400, 404 errors

## Examples

### Create Author
```bash
curl -X POST http://localhost:3000/authors \
  -H "Content-Type: application/json" \
  -d '{"name": "Stephen King"}'
```

### Create Book
```bash
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{"title": "The Shining", "price": 15.99, "authorId": 1}'
```

### Get All Books
```bash
curl http://localhost:3000/books
```

### Update Book Price
```bash
curl -X PUT http://localhost:3000/books/1 \
  -H "Content-Type: application/json" \
  -d '{"price": 20.00}'
```

### Delete Book
```bash
curl -X DELETE http://localhost:3000/books/1
```

## Swagger Documentation

Interactive API documentation available at:
```
http://localhost:3000/api-docs
```

You can test all endpoints directly from Swagger UI.

## Error Handling

All errors return JSON:
```json
{
  "error": "Error description"
}
```

HTTP Status Codes:
- 200 - Success (GET, PUT, DELETE)
- 201 - Created (POST)
- 400 - Bad Request (validation error)
- 404 - Not Found
- 500 - Server Error

## Team Members and Work Distribution

### Member 1: Author CRUD + Documentation
- Created `AuthorController.js`
- Created `/routes/authors.js`
- Wrote `tests/author.test.js`
- Created initial README

### Member 2: Book CRUD + API Integration
- Created `BookController.js`
- Created `/routes/books.js`
- Wrote `tests/book.test.js`
- Business rule implementation (price > 0)

### Member 3: Testing + Documentation + API Docs
- Created integration tests (`tests/integration.test.js`)
- Configured Swagger/OpenAPI
- Updated README with complete documentation
- Error handling implementation

## Database

Uses SQLite:
- File-based storage: `database.sqlite`
- Automatic table creation on startup
- No external database needed

## Git Branches

```
main          - Production code
dev           - Development branch
feature/...   - Feature branches
```

## Notes for Presentation

- Keep explanations simple and clear
- Show the 3 test flows working
- Demonstrate Swagger UI
- Explain MVC separation
- Show how ORM maps to database

## License

MIT
