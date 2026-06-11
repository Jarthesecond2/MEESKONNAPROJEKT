const { Book, Author } = require('../models');

// get all books
const getAllBooks = async (req, res) => {
  try {
    const books = await Book.findAll({
      include: Author
    });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// get book by id
const getBookById = async (req, res) => {
  try {
    const id = req.params.id;
    const book = await Book.findByPk(id, {
      include: Author
    });
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// create new book
const createBook = async (req, res) => {
  try {
    const { title, price, authorId } = req.body;
    
    if (!title || !price || !authorId) {
      return res.status(400).json({ error: 'Title, price, and authorId required' });
    }
    
    if (price <= 0) {
      return res.status(400).json({ error: 'Price must be greater than 0' });
    }
    
    const author = await Author.findByPk(authorId);
    if (!author) {
      return res.status(400).json({ error: 'Author not found' });
    }
    
    const book = await Book.create({ title, price, authorId });
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// update book
const updateBook = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, price, authorId } = req.body;
    const book = await Book.findByPk(id);
    
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    
    if (price && price <= 0) {
      return res.status(400).json({ error: 'Price must be greater than 0' });
    }
    
    if (title) book.title = title;
    if (price) book.price = price;
    if (authorId) book.authorId = authorId;
    
    await book.save();
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// delete book
const deleteBook = async (req, res) => {
  try {
    const id = req.params.id;
    const book = await Book.findByPk(id);
    
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    
    await book.destroy();
    res.json({ message: 'Book deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
};
