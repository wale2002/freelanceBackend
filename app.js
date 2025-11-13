const express = require('express');
const cors = require('cors');
const {
  helmet,
  limiter,
  hpp,
  xss,
} = require('./middleware/securityMiddleware');
const errorHandler = require('./middleware/errorMiddleware');
const morgan = require('morgan');

const app = express();

app.use(helmet());
app.use(limiter);
app.use(hpp());
app.use(xss());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/projects', require('./routes/projectRoutes'));
app.use('/api/matches', require('./routes/matchRoutes'));
app.use('/api/chats', require('./routes/chatRoutes'));
app.use('/api/proposals', require('./routes/proposalRoutes'));

app.use(errorHandler);

module.exports = app;
