require('dotenv').config();

// Values come from environment variables, or a local .env file (see .env.example)
module.exports = {
    DATABASE: process.env.DATABASE,
    EMAIL: process.env.EMAIL,
    PORT: process.env.PORT || 1337,
    NODE_MAILER_EMAIL: process.env.NODE_MAILER_EMAIL,
    PASSWORD: process.env.PASSWORD
};
