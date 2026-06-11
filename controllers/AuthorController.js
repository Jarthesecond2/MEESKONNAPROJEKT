const { Author, Book } = require('../models');

// get all authors
const getAllAuthors = async (req, res) => {
  try {
    const authors = await Author.findAll({
      include: Book
    });
    res.json(authors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// get author by id
const getAuthorById = async (req, res) => {
  try {
    const id = req.params.id;
    const author = await Author.findByPk(id, {
      include: Book
    });
    if (!author) {
      return res.status(404).json({ error: 'Author not found' });
    }
    res.json(author);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// create new author
const createAuthor = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Name is required' });
    }
    const author = await Author.create({ name });
    res.status(201).json(author);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// update author
const updateAuthor = async (req, res) => {
  try {
    const id = req.params.id;
    const { name } = req.body;
    const author = await Author.findByPk(id);
    if (!author) {
      return res.status(404).json({ error: 'Author not found' });
    }
    author.name = name;
    await author.save();
    res.json(author);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// delete author
const deleteAuthor = async (req, res) => {
  try {
    const id = req.params.id;
    const author = await Author.findByPk(id);
    if (!author) {
      return res.status(404).json({ error: 'Author not found' });
    }
    await author.destroy();
    res.json({ message: 'Author deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getAllAuthors,
  getAuthorById,
  createAuthor,
  updateAuthor,
  deleteAuthor
};
