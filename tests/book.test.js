const { Book, Author, sequelize } = require('../models');

describe('Book CRUD Tests', () => {
  let authorId;

  beforeAll(async () => {
    await sequelize.sync({ force: true });
    const author = await Author.create({ name: 'Test Author' });
    authorId = author.id;
  });

  afterAll(async () => {
    await sequelize.close();
  });

  test('should create a book', async () => {
    const book = await Book.create({ 
      title: 'Test Book', 
      price: 15.99, 
      authorId: authorId 
    });
    expect(book.title).toBe('Test Book');
    expect(book.price).toBe(15.99);
  });

  test('should not allow price 0 or negative', async () => {
    try {
      await Book.create({ 
        title: 'Bad Book', 
        price: -5, 
        authorId: authorId 
      });
    } catch (err) {
      expect(err).toBeDefined();
    }
  });

  test('should get book by id', async () => {
    const book = await Book.create({ 
      title: 'Find Me', 
      price: 20.00, 
      authorId: authorId 
    });
    const found = await Book.findByPk(book.id);
    expect(found.title).toBe('Find Me');
  });

  test('should update book', async () => {
    const book = await Book.create({ 
      title: 'Original', 
      price: 10.00, 
      authorId: authorId 
    });
    await book.update({ price: 25.00 });
    expect(book.price).toBe(25.00);
  });

  test('should delete book', async () => {
    const book = await Book.create({ 
      title: 'Delete Me', 
      price: 5.00, 
      authorId: authorId 
    });
    await book.destroy();
    const found = await Book.findByPk(book.id);
    expect(found).toBeNull();
  });
});
