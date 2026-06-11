const sequelize = require('../config/database');
const Author = require('./Author');
const Book = require('./Book');

// set up relationships
Author.hasMany(Book, { 
  foreignKey: 'authorId',
  onDelete: 'CASCADE' 
});

Book.belongsTo(Author, {
  foreignKey: 'authorId'
});

module.exports = {
  sequelize,
  Author,
  Book
};
