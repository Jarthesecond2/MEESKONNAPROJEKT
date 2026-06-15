const express = require('express');
const { sequelize, Author, Book } = require('./models');
const { swaggerUi, specs } = require('./swagger/swagger');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

// swagger
const swaggerOptions = {
  customCss: `
    .swagger-ui .topbar-wrapper {
      display: flex !important;
      justify-content: space-between !important;
      align-items: center !important;
    }
    .swagger-ui .topbar {
      display: flex !important;
      justify-content: flex-start !important;
      align-items: center !important;
      padding: 10px 0 !important;
      gap: 20px;
    }
    .login-btn-topbar {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white !important;
      padding: 10px 20px !important;
      border-radius: 4px;
      text-decoration: none !important;
      font-weight: 600;
      cursor: pointer;
      border: none;
      font-size: 14px;
      transition: all 0.3s;
      display: inline-block;
    }
    .login-btn-topbar:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
      color: white !important;
    }
  `,
  customJs: `
    window.onload = function() {
      setTimeout(function() {
        const topbar = document.querySelector('.swagger-ui .topbar');
        if (topbar && !document.getElementById('loginBtnCustom')) {
          const loginBtn = document.createElement('a');
          loginBtn.id = 'loginBtnCustom';
          loginBtn.href = '/login';
          loginBtn.className = 'login-btn-topbar';
          loginBtn.textContent = '🔐 Login';
          topbar.insertBefore(loginBtn, topbar.firstChild);
        }
      }, 500);
    }
  `
};

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, swaggerOptions));

// routes
const authorsRouter = require('./routes/authors');
const booksRouter = require('./routes/books');
const authRouter = require('./routes/auth');

app.use('/auth', authRouter);
app.use('/authors', authorsRouter);
app.use('/books', booksRouter);

// Redirect /login to login page
app.get('/login', (req, res) => {
  res.redirect('/login.html');
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Swagger docs: http://localhost:${PORT}/api-docs`);
  });
}

module.exports = app;
