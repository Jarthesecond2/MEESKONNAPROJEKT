const express = require('express');
const { sequelize, Author, Book } = require('./models');
const { swaggerUi, specs } = require('./swagger/swagger');

const app = express();
const PORT = 3000;

app.use(express.json());

// swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// routes
const authorsRouter = require('./routes/authors');
const booksRouter = require('./routes/books');

app.use('/authors', authorsRouter);
app.use('/books', booksRouter);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Swagger docs: http://localhost:${PORT}/api-docs`);
  });
}

module.exports = app;
