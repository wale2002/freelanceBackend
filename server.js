// const http = require('http');
// const { Server } = require('socket.io');
// const app = require('./app');
// const { setupSocket } = require('./services/chatService'); // Assuming this is your socket handler
// const connectDB = require('./config/db');
// require('./config/env'); // Loads .env (dotenv)
// const fs = require('fs');

// if (!fs.existsSync('uploads')) {
//   fs.mkdirSync('uploads', { recursive: true }); // Create dir if missing, with recursive support
// }

// // Global error handler for uncaught exceptions
// process.on('uncaughtException', (err) => {
//   console.error('Uncaught Exception:', err);
//   process.exit(1);
// });

// process.on('unhandledRejection', (err) => {
//   console.error('Unhandled Rejection:', err);
//   process.exit(1);
// });

// // Graceful shutdown
// process.on('SIGTERM', async () => {
//   console.log('SIGTERM received, shutting down gracefully');
//   await connectDB.disconnect(); // Assuming your connectDB has a disconnect method
//   server.close(() => {
//     console.log('HTTP server closed');
//     process.exit(0);
//   });
// });

// const port = process.env.PORT || 5000;

// (async () => {
//   try {
//     await connectDB(); // Connect to MongoDB
//     const server = http.createServer(app);

//     // Socket.io setup with improved CORS (match your app's CORS if possible; '*' for dev)
//     const io = new Server(server, {
//       cors: {
//         origin: process.env.NODE_ENV === 'production' ? false : '*', // Secure in prod
//         methods: ['GET', 'POST'],
//         credentials: true,
//       },
//     });

//     // Attach io to app for use in middleware/routes (e.g., for HTTP-triggered emits)
//     app.set('io', io);

//     // Setup socket events
//     setupSocket(io);

//     // Middleware to attach io to req (optional, for controllers to emit if needed)
//     app.use((req, res, next) => {
//       req.io = io;
//       next();
//     });

//     server.listen(port, () => {
//       console.log(`Server running on port ${port}`);
//       console.log(`Socket.io ready for connections`);
//     });
//   } catch (error) {
//     console.error('Failed to start server:', error);
//     process.exit(1);
//   }
// })();

const http = require('http');
const { Server } = require('socket.io');
const app = require('./app');
const { setupSocket } = require('./services/chatService');
const connectDB = require('./config/db');
require('./config/env'); // Loads .env
const fs = require('fs');

if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads', { recursive: true });
}

// Global error handlers
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
  process.exit(1);
});

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM received, shutting down gracefully');
  await connectDB.disconnect?.(); // Optional chaining if not implemented
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

const port = process.env.PORT || 5000;

(async () => {
  try {
    await connectDB();
    console.log('✅ DB connection successful');

    const server = http.createServer(app);

    // Enhanced Socket.io with prod-safe CORS
    const allowedOrigins =
      process.env.NODE_ENV === 'production'
        ? [process.env.FRONTEND_URL || 'https://yourapp.com'] // Set FRONTEND_URL in .env
        : ['http://localhost:3000']; // Dev fallback

    const io = new Server(server, {
      cors: {
        origin: allowedOrigins,
        methods: ['GET', 'POST'],
        credentials: true,
      },
      transports: ['websocket', 'polling'], // Fallback for unreliable networks
    });

    // Attach io globally
    app.set('io', io);

    // Setup sockets
    setupSocket(io);
    console.log('Socket.io ready for connections');

    // Attach io to req for controllers
    app.use((req, res, next) => {
      req.io = io;
      next();
    });

    server.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });

    // Export server for testing if needed
    global.server = server;
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
})();
