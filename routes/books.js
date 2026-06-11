const express = require('express');
const router = express.Router();
const { getAllBooks, getBookById, createBook, updateBook, deleteBook } = require('../controllers/BookController');

/**
 * @swagger
 * /books:
 *   get:
 *     summary: Get all books
 *     responses:
 *       200:
 *         description: List of books
 */
router.get('/', getAllBooks);

/**
 * @swagger
 * /books/{id}:
 *   get:
 *     summary: Get book by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Book found
 */
router.get('/:id', getBookById);

/**
 * @swagger
 * /books:
 *   post:
 *     summary: Create new book
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               price:
 *                 type: number
 *               authorId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Book created
 *       400:
 *         description: Price must be > 0
 */
router.post('/', createBook);

/**
 * @swagger
 * /books/{id}:
 *   put:
 *     summary: Update book
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Book updated
 */
router.put('/:id', updateBook);

/**
 * @swagger
 * /books/{id}:
 *   delete:
 *     summary: Delete book
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Book deleted
 */
router.delete('/:id', deleteBook);

module.exports = router;
