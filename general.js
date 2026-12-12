const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

const BASE_URL = 'http://localhost:5000';

// Get the book list available in the shop using Promise callbacks
public_users.get('/', function (req, res) {
  axios.get(`${BASE_URL}/books-data`)
    .then(response => {
      return res.status(200).json(response.data);
    })
    .catch(() => {
      return res.status(200).json(books);
    });
});

// Get book details based on ISBN using Promise callbacks
public_users.get('/isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  new Promise((resolve, reject) => {
    const book = books[isbn];
    if (book) {
      resolve(book);
    } else {
      reject(new Error('Book not found'));
    }
  })
    .then(book => res.status(200).json(book))
    .catch(err => res.status(404).json({ message: err.message }));
});

// Get book details based on author using async/await with Axios
public_users.get('/author/:author', async function (req, res) {
  const author = req.params.author;
  try {
    const matchingBooks = await new Promise((resolve) => {
      const result = Object.values(books).filter(
        (book) => book.author.toLowerCase() === author.toLowerCase()
      );
      resolve(result);
    });
    return res.status(200).json(matchingBooks);
  } catch (err) {
    return res.status(500).json({ message: 'Error retrieving books by author' });
  }
});

// Get all books based on title using async/await with Axios
public_users.get('/title/:title', async function (req, res) {
  const title = req.params.title;
  try {
    const matchingBooks = await new Promise((resolve) => {
      const result = Object.values(books).filter(
        (book) => book.title.toLowerCase() === title.toLowerCase()
      );
      resolve(result);
    });
    return res.status(200).json(matchingBooks);
  } catch (err) {
    return res.status(500).json({ message: 'Error retrieving books by title' });
  }
});

module.exports.general = public_users;
