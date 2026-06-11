const { Author, Book, sequelize } = require('../models');

describe('Author CRUD Tests', () => {
  beforeAll(async () => {
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  test('should create an author', async () => {
    const author = await Author.create({ name: 'John Doe' });
    expect(author.name).toBe('John Doe');
    expect(author.id).toBeDefined();
  });

  test('should get author by id', async () => {
    const author = await Author.create({ name: 'Jane Smith' });
    const found = await Author.findByPk(author.id);
    expect(found.name).toBe('Jane Smith');
  });

  test('should update author', async () => {
    const author = await Author.create({ name: 'Old Name' });
    await author.update({ name: 'New Name' });
    expect(author.name).toBe('New Name');
  });

  test('should delete author', async () => {
    const author = await Author.create({ name: 'To Delete' });
    await author.destroy();
    const found = await Author.findByPk(author.id);
    expect(found).toBeNull();
  });

  test('should get all authors', async () => {
    await Author.create({ name: 'Author 1' });
    await Author.create({ name: 'Author 2' });
    const authors = await Author.findAll();
    expect(authors.length).toBeGreaterThanOrEqual(2);
  });
});
