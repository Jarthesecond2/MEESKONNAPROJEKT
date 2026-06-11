const request = require('supertest');
const app = require('../server');
const { sequelize, Author, Book } = require('../models');

describe('HTTP Integration Tests', () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  describe('POST → GET flow', () => {
    test('should create author and get it back', async () => {
      // Create
      const createRes = await request(app)
        .post('/authors')
        .send({ name: 'Integration Author' });
      
      expect(createRes.status).toBe(201);
      expect(createRes.body.name).toBe('Integration Author');
      
      const authorId = createRes.body.id;

      // Get
      const getRes = await request(app)
        .get(`/authors/${authorId}`);
      
      expect(getRes.status).toBe(200);
      expect(getRes.body.name).toBe('Integration Author');
    });
  });

  describe('POST → PUT → GET flow', () => {
    test('should create, update, and get author', async () => {
      // Create
      const createRes = await request(app)
        .post('/authors')
        .send({ name: 'Original Name' });
      
      const authorId = createRes.body.id;

      // Update
      const updateRes = await request(app)
        .put(`/authors/${authorId}`)
        .send({ name: 'Updated Name' });
      
      expect(updateRes.status).toBe(200);
      expect(updateRes.body.name).toBe('Updated Name');

      // Get
      const getRes = await request(app)
        .get(`/authors/${authorId}`);
      
      expect(getRes.body.name).toBe('Updated Name');
    });
  });

  describe('POST → DELETE → GET flow', () => {
    test('should create, delete, and verify deletion', async () => {
      // Create
      const createRes = await request(app)
        .post('/authors')
        .send({ name: 'To Delete' });
      
      const authorId = createRes.body.id;

      // Delete
      const deleteRes = await request(app)
        .delete(`/authors/${authorId}`);
      
      expect(deleteRes.status).toBe(200);

      // Get (should be 404)
      const getRes = await request(app)
        .get(`/authors/${authorId}`);
      
      expect(getRes.status).toBe(404);
    });
  });

  describe('Book HTTP flows', () => {
    let authorId;

    beforeEach(async () => {
      const author = await Author.create({ name: 'Test Author' });
      authorId = author.id;
    });

    test('POST → GET book', async () => {
      // Create book
      const createRes = await request(app)
        .post('/books')
        .send({ title: 'Test Book', price: 19.99, authorId: authorId });
      
      expect(createRes.status).toBe(201);
      const bookId = createRes.body.id;

      // Get book
      const getRes = await request(app)
        .get(`/books/${bookId}`);
      
      expect(getRes.status).toBe(200);
      expect(getRes.body.title).toBe('Test Book');
    });

    test('should reject book with price <= 0', async () => {
      const res = await request(app)
        .post('/books')
        .send({ title: 'Bad Book', price: 0, authorId: authorId });
      
      expect(res.status).toBe(400);
    });

    test('POST → PUT → GET book', async () => {
      // Create
      const createRes = await request(app)
        .post('/books')
        .send({ title: 'Original', price: 10.00, authorId: authorId });
      
      const bookId = createRes.body.id;

      // Update
      const updateRes = await request(app)
        .put(`/books/${bookId}`)
        .send({ price: 25.00 });
      
      expect(updateRes.status).toBe(200);

      // Get
      const getRes = await request(app)
        .get(`/books/${bookId}`);
      
      expect(getRes.body.price).toBe(25);
    });
  });

  describe('Error handling', () => {
    test('should return 404 for non-existent author', async () => {
      const res = await request(app)
        .get('/authors/999');
      
      expect(res.status).toBe(404);
      expect(res.body.error).toBeDefined();
    });

    test('should return 400 for missing author name', async () => {
      const res = await request(app)
        .post('/authors')
        .send({});
      
      expect(res.status).toBe(400);
    });

    test('should return 400 for invalid book data', async () => {
      const res = await request(app)
        .post('/books')
        .send({ title: 'No Price' });
      
      expect(res.status).toBe(400);
    });
  });
});
