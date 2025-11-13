const validator = require('validator');

const isValidEmail = (email) => validator.isEmail(email);

// Add more validation functions as needed

module.exports = { isValidEmail };