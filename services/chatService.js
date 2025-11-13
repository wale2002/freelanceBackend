// // const Chat = require('../models/Chat');

// // const setupSocket = (io) => {
// //   io.on('connection', (socket) => {
// //     console.log('User connected');
// //     socket.on('joinChat', (chatId) => {
// //       socket.join(chatId);
// //     });
// //     socket.on('sendMessage', async (data) => {
// //       await Chat.findByIdAndUpdate(data.chatId, {
// //         $push: { messages: { sender: data.sender, text: data.text, timestamp: new Date() } },
// //       });
// //       io.to(data.chatId).emit('newMessage', data);
// //     });
// //     socket.on('disconnect', () => {
// //       console.log('User disconnected');
// //     });
// //   });
// // };

// // module.exports = { setupSocket };

// // services/chatService.js (Updated: Add token auth, populate sender name, error handling)
// const Chat = require('../models/Chat');
// const jwt = require('jsonwebtoken');

// const setupSocket = (io) => {
//   io.use((socket, next) => {
//     const token = socket.handshake.auth.token; // Frontend sends token in connect
//     if (!token) return next(new Error('Authentication error'));
//     try {
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);
//       socket.user = decoded; // Attach user to socket
//       next();
//     } catch (err) {
//       next(new Error('Invalid token'));
//     }
//   });

//   io.on('connection', (socket) => {
//     console.log('User connected:', socket.id, 'as', socket.user.id);

//     socket.on('joinChat', (chatId) => {
//       // Verify user in chat
//       if (!socket.user.id || !chatId)
//         return socket.emit('error', { msg: 'Invalid join' });
//       Chat.findOne(
//         { _id: chatId, participants: socket.user.id },
//         (err, chat) => {
//           if (err || !chat)
//             return socket.emit('error', { msg: 'Not authorized' });
//           socket.join(chatId);
//           console.log(`User ${socket.id} joined chat ${chatId}`);
//           socket.emit('joined', { chatId }); // Confirm to client
//         },
//       );
//     });

//     socket.on('sendMessage', async (data) => {
//       const { chatId, text } = data;
//       if (!text?.trim() || !socket.user.id) {
//         return socket.emit('error', { msg: 'Invalid message' });
//       }

//       try {
//         const chat = await Chat.findOne({
//           _id: chatId,
//           participants: socket.user.id,
//         });
//         if (!chat) return socket.emit('error', { msg: 'Not authorized' });

//         const newMessage = {
//           text: text.trim(),
//           sender: socket.user.id,
//           timestamp: new Date(),
//         };
//         chat.messages.push(newMessage);
//         chat.updatedAt = new Date();
//         await chat.save();

//         // Populate full sender for broadcast
//         await chat.populate('messages.sender', 'name profileImage role'); // Add role/image if in schema
//         const populatedMessage =
//           chat.messages[chat.messages.length - 1].toObject();

//         // Broadcast to room (excluding sender for clean UX, or include for confirmation)
//         socket.to(chatId).emit('newMessage', {
//           ...populatedMessage,
//           chatId,
//         });

//         // Confirm to sender
//         socket.emit('messageSent', { ...populatedMessage, chatId });
//       } catch (error) {
//         console.error('Socket send error:', error);
//         socket.emit('error', { msg: 'Server error' });
//       }
//     });

//     socket.on('disconnect', () => {
//       console.log('User disconnected:', socket.id);
//     });
//   });
// };

// module.exports = { setupSocket };

const Chat = require('../models/Chat');
const jwt = require('jsonwebtoken');

const setupSocket = (io) => {
  // Auth middleware for all connections
  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) return next(new Error('Authentication error'));
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.user = decoded; // { id, ... }
      next();
    } catch (err) {
      console.error('Socket auth failed:', err.message);
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id} as ${socket.user.id}`);

    socket.on('joinChat', (chatId) => {
      if (!socket.user.id || !chatId) {
        return socket.emit('error', { msg: 'Invalid join request' });
      }

      // Async/await for consistency
      Chat.findOne({ _id: chatId, participants: socket.user.id })
        .then((chat) => {
          if (!chat) {
            return socket.emit('error', {
              msg: 'Not authorized for this chat',
            });
          }
          socket.join(chatId);
          console.log(`User ${socket.user.id} joined chat ${chatId}`);
          socket.emit('joined', { chatId });
        })
        .catch((err) => {
          console.error('Join chat error:', err);
          socket.emit('error', { msg: 'Server error' });
        });
    });

    socket.on('sendMessage', async (data) => {
      const { chatId, text } = data;
      if (!text?.trim() || !socket.user.id) {
        return socket.emit('error', { msg: 'Invalid message data' });
      }

      try {
        const chat = await Chat.findOne({
          _id: chatId,
          participants: socket.user.id,
        });
        if (!chat) {
          return socket.emit('error', { msg: 'Not authorized for this chat' });
        }

        const newMessage = {
          text: text.trim(),
          sender: socket.user.id,
          timestamp: new Date(),
        };
        chat.messages.push(newMessage);
        chat.updatedAt = new Date();
        await chat.save();

        // Optimized: Populate only the new message's sender
        await Chat.populate(chat.messages[chat.messages.length - 1], {
          path: 'sender',
          select: 'name profileImage role',
        });
        const populatedMessage =
          chat.messages[chat.messages.length - 1].toObject();

        const broadcastData = {
          ...populatedMessage,
          chatId,
        };

        // Broadcast to others in room
        socket.to(chatId).emit('newMessage', broadcastData);
        console.log(
          `Broadcast newMessage to chat ${chatId} (excluding sender)`,
        );

        // Confirm to sender (with real _id)
        socket.emit('messageSent', broadcastData);
      } catch (error) {
        console.error('Socket sendMessage error:', error);
        socket.emit('error', { msg: 'Failed to send message' });
      }
    });

    socket.on('disconnect', () => {
      console.log(
        `User disconnected: ${socket.id} (${socket.user?.id || 'unknown'})`,
      );
      // Optional: Leave all rooms
      socket.rooms.forEach((room) => {
        if (room !== socket.id) socket.leave(room);
      });
    });

    // Handle connection errors gracefully
    socket.on('error', (err) => {
      console.error('Socket error:', err);
    });
  });
};

module.exports = { setupSocket };
