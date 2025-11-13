// // // // // const Chat = require('../models/Chat');
// // // // // const User = require('../models/User'); // For validation

// // // // // const initiateChat = async (req, res) => {
// // // // //   try {
// // // // //     const { otherUserId, initialMessage } = req.body;

// // // // //     if (
// // // // //       !otherUserId ||
// // // // //       !require('mongoose').Types.ObjectId.isValid(otherUserId)
// // // // //     ) {
// // // // //       return res.status(400).json({ msg: 'Invalid otherUserId' });
// // // // //     }

// // // // //     const otherUser = await User.findById(otherUserId);
// // // // //     if (!otherUser) {
// // // // //       return res.status(404).json({ msg: 'User not found' });
// // // // //     }

// // // // //     if (req.user.id.toString() === otherUserId) {
// // // // //       return res.status(400).json({ msg: 'Cannot chat with yourself' });
// // // // //     }

// // // // //     let chat = await Chat.findOne({
// // // // //       participants: { $all: [req.user.id, otherUserId] },
// // // // //     });

// // // // //     if (chat) {
// // // // //       return res.json(chat);
// // // // //     }

// // // // //     chat = new Chat({
// // // // //       participants: [req.user.id, otherUserId],
// // // // //       messages: initialMessage
// // // // //         ? [{ text: initialMessage, sender: req.user.id, timestamp: new Date() }]
// // // // //         : [],
// // // // //     });
// // // // //     await chat.save();

// // // // //     res.status(201).json(chat);
// // // // //   } catch (error) {
// // // // //     console.error(error);
// // // // //     res.status(500).json({ msg: 'Server error' });
// // // // //   }
// // // // // };

// // // // // const getChats = async (req, res) => {
// // // // //   try {
// // // // //     const chats = await Chat.find({ participants: req.user.id })
// // // // //       .populate('participants', 'name email')
// // // // //       .populate({ path: 'messages.sender', select: 'name' }) // Nested populate for messages
// // // // //       .sort({ updatedAt: -1 })
// // // // //       .select('-__v'); // Hide version key
// // // // //     res.json(chats);
// // // // //   } catch (error) {
// // // // //     console.error(error);
// // // // //     res.status(500).json({ msg: 'Server error' });
// // // // //   }
// // // // // };

// // // // // const sendMessage = async (req, res) => {
// // // // //   // No io param for HTTP
// // // // //   try {
// // // // //     const { chatId } = req.params;
// // // // //     const { text } = req.body;

// // // // //     if (!text || text.trim().length === 0) {
// // // // //       return res.status(400).json({ msg: 'Message cannot be empty' });
// // // // //     }

// // // // //     const chat = await Chat.findOne({ _id: chatId, participants: req.user.id });
// // // // //     if (!chat) {
// // // // //       return res.status(403).json({ msg: 'Not authorized for this chat' });
// // // // //     }

// // // // //     const newMessage = {
// // // // //       text: text.trim(),
// // // // //       sender: req.user.id,
// // // // //       timestamp: new Date(),
// // // // //     };
// // // // //     chat.messages.push(newMessage);
// // // // //     chat.updatedAt = new Date();
// // // // //     await chat.save();

// // // // //     await chat.populate('messages.sender', 'name');

// // // // //     // Optional: If you want to emit from HTTP (e.g., inject io via middleware), add:
// // // // //     // if (req.io && typeof req.io.to === 'function') {
// // // // //     //   req.io.to(chatId).emit('newMessage', { ...newMessage, senderName: chat.messages[chat.messages.length - 1].sender.name });
// // // // //     // }

// // // // //     res.json({ message: chat.messages[chat.messages.length - 1] });
// // // // //   } catch (error) {
// // // // //     console.error(error);
// // // // //     res.status(500).json({ msg: 'Server error' });
// // // // //   }
// // // // // };

// // // // // module.exports = { initiateChat, getChats, sendMessage };

// // // // const Chat = require('../models/Chat');
// // // // const User = require('../models/User'); // For validation

// // // // const initiateChat = async (req, res) => {
// // // //   try {
// // // //     // Basic auth check
// // // //     if (!req.user || !req.user.id) {
// // // //       return res.status(401).json({ message: 'Unauthorized' });
// // // //     }

// // // //     const { otherUserId, initialMessage } = req.body;

// // // //     if (
// // // //       !otherUserId ||
// // // //       !require('mongoose').Types.ObjectId.isValid(otherUserId)
// // // //     ) {
// // // //       return res.status(400).json({ msg: 'Invalid otherUserId' });
// // // //     }

// // // //     const otherUser = await User.findById(otherUserId);
// // // //     if (!otherUser) {
// // // //       return res.status(404).json({ msg: 'User not found' });
// // // //     }

// // // //     if (req.user.id.toString() === otherUserId) {
// // // //       return res.status(400).json({ msg: 'Cannot chat with yourself' });
// // // //     }

// // // //     let chat = await Chat.findOne({
// // // //       participants: { $all: [req.user.id, otherUserId] },
// // // //     });

// // // //     if (chat) {
// // // //       return res.json(chat);
// // // //     }

// // // //     chat = new Chat({
// // // //       participants: [req.user.id, otherUserId],
// // // //       messages: initialMessage
// // // //         ? [{ text: initialMessage, sender: req.user.id, timestamp: new Date() }]
// // // //         : [],
// // // //     });
// // // //     await chat.save();

// // // //     res.status(201).json(chat);
// // // //   } catch (error) {
// // // //     console.error(error);
// // // //     res.status(500).json({ msg: 'Server error' });
// // // //   }
// // // // };

// // // // const getChats = async (req, res) => {
// // // //   try {
// // // //     // Basic auth check
// // // //     if (!req.user || !req.user.id) {
// // // //       return res.status(401).json({ message: 'Unauthorized' });
// // // //     }

// // // //     const chats = await Chat.find({ participants: req.user.id })
// // // //       .populate('participants', 'name email')
// // // //       .populate({ path: 'messages.sender', select: 'name' }) // Nested populate for messages
// // // //       .sort({ updatedAt: -1 })
// // // //       .select('-__v'); // Hide version key
// // // //     res.json(chats);
// // // //   } catch (error) {
// // // //     console.error(error);
// // // //     res.status(500).json({ msg: 'Server error' });
// // // //   }
// // // // };

// // // // const sendMessage = async (req, res) => {
// // // //   // No io param for HTTP
// // // //   try {
// // // //     // Basic auth check
// // // //     if (!req.user || !req.user.id) {
// // // //       return res.status(401).json({ message: 'Unauthorized' });
// // // //     }

// // // //     const { chatId } = req.params;
// // // //     const { text } = req.body;

// // // //     if (!text || text.trim().length === 0) {
// // // //       return res.status(400).json({ msg: 'Message cannot be empty' });
// // // //     }

// // // //     const chat = await Chat.findOne({ _id: chatId, participants: req.user.id });
// // // //     if (!chat) {
// // // //       return res.status(403).json({ msg: 'Not authorized for this chat' });
// // // //     }

// // // //     const newMessage = {
// // // //       text: text.trim(),
// // // //       sender: req.user.id,
// // // //       timestamp: new Date(),
// // // //     };
// // // //     chat.messages.push(newMessage);
// // // //     chat.updatedAt = new Date();
// // // //     await chat.save();

// // // //     await chat.populate('messages.sender', 'name');

// // // //     // Optional: If you want to emit from HTTP (e.g., inject io via middleware), add:
// // // //     if (req.io && typeof req.io.to === 'function') {
// // // //       req.io
// // // //         .to(chatId)
// // // //         .emit('newMessage', {
// // // //           ...newMessage,
// // // //           senderName: chat.messages[chat.messages.length - 1].sender.name,
// // // //         });
// // // //     }

// // // //     res.json({ message: chat.messages[chat.messages.length - 1] });
// // // //   } catch (error) {
// // // //     console.error(error);
// // // //     res.status(500).json({ msg: 'Server error' });
// // // //   }
// // // // };

// // // // module.exports = { initiateChat, getChats, sendMessage };

// // // // controllers/chatController.js (Updated: Added 'role' to participants populate for frontend chat display)
// // // const Chat = require('../models/Chat');
// // // const User = require('../models/User'); // For validation

// // // const initiateChat = async (req, res) => {
// // //   try {
// // //     // Basic auth check
// // //     if (!req.user || !req.user.id) {
// // //       return res.status(401).json({ message: 'Unauthorized' });
// // //     }

// // //     const { otherUserId, initialMessage } = req.body;

// // //     if (
// // //       !otherUserId ||
// // //       !require('mongoose').Types.ObjectId.isValid(otherUserId)
// // //     ) {
// // //       return res.status(400).json({ msg: 'Invalid otherUserId' });
// // //     }

// // //     const otherUser = await User.findById(otherUserId);
// // //     if (!otherUser) {
// // //       return res.status(404).json({ msg: 'User not found' });
// // //     }

// // //     if (req.user.id.toString() === otherUserId) {
// // //       return res.status(400).json({ msg: 'Cannot chat with yourself' });
// // //     }

// // //     let chat = await Chat.findOne({
// // //       participants: { $all: [req.user.id, otherUserId] },
// // //     });

// // //     if (chat) {
// // //       return res.json(chat);
// // //     }

// // //     chat = new Chat({
// // //       participants: [req.user.id, otherUserId],
// // //       messages: initialMessage
// // //         ? [{ text: initialMessage, sender: req.user.id, timestamp: new Date() }]
// // //         : [],
// // //     });
// // //     await chat.save();

// // //     res.status(201).json(chat);
// // //   } catch (error) {
// // //     console.error(error);
// // //     res.status(500).json({ msg: 'Server error' });
// // //   }
// // // };

// // // const getChats = async (req, res) => {
// // //   try {
// // //     // Basic auth check
// // //     if (!req.user || !req.user.id) {
// // //       return res.status(401).json({ message: 'Unauthorized' });
// // //     }

// // //     const chats = await Chat.find({ participants: req.user.id })
// // //       .populate('participants', 'name email role') // UPDATED: Added 'role' for frontend display (e.g., freelancer badge)
// // //       .populate({ path: 'messages.sender', select: 'name' }) // Nested populate for messages
// // //       .sort({ updatedAt: -1 })
// // //       .select('-__v'); // Hide version key
// // //     res.json(chats);
// // //   } catch (error) {
// // //     console.error(error);
// // //     res.status(500).json({ msg: 'Server error' });
// // //   }
// // // };

// // // // controllers/chatController.js (Unchanged, but now broadcasts via req.io)
// // // const sendMessage = async (req, res) => {
// // //   // ... existing code ...
// // //   await chat.save();
// // //   await chat.populate('messages.sender', 'name');

// // //   const fullMessage = {
// // //     ...newMessage,
// // //     sender: chat.messages[chat.messages.length - 1].sender,
// // //     chatId: chat._id,
// // //   };

// // //   // Broadcast via io (now available)
// // //   if (req.io && typeof req.io.to === 'function') {
// // //     req.io.to(chat._id).emit('newMessage', fullMessage);
// // //     console.log('HTTP fallback: Broadcast newMessage to chat', chat._id); // Debug
// // //   }

// // //   res.json({ message: fullMessage });
// // // };

// // // // const sendMessage = async (req, res) => {
// // // //   // No io param for HTTP
// // // //   try {
// // // //     // Basic auth check
// // // //     if (!req.user || !req.user.id) {
// // // //       return res.status(401).json({ message: 'Unauthorized' });
// // // //     }

// // // //     const { chatId } = req.params;
// // // //     const { text } = req.body;

// // // //     if (!text || text.trim().length === 0) {
// // // //       return res.status(400).json({ msg: 'Message cannot be empty' });
// // // //     }

// // // //     const chat = await Chat.findOne({ _id: chatId, participants: req.user.id });
// // // //     if (!chat) {
// // // //       return res.status(403).json({ msg: 'Not authorized for this chat' });
// // // //     }

// // // //     const newMessage = {
// // // //       text: text.trim(),
// // // //       sender: req.user.id,
// // // //       timestamp: new Date(),
// // // //     };
// // // //     chat.messages.push(newMessage);
// // // //     chat.updatedAt = new Date();
// // // //     await chat.save();

// // // //     await chat.populate('messages.sender', 'name');

// // // //     // Optional: If you want to emit from HTTP (e.g., inject io via middleware), add:
// // // //     if (req.io && typeof req.io.to === 'function') {
// // // //       req.io.to(chatId).emit('newMessage', {
// // // //         ...newMessage,
// // // //         senderName: chat.messages[chat.messages.length - 1].sender.name,
// // // //       });
// // // //     }

// // // //     res.json({ message: chat.messages[chat.messages.length - 1] });
// // // //   } catch (error) {
// // // //     console.error(error);
// // // //     res.status(500).json({ msg: 'Server error' });
// // // //   }
// // // // };

// // // module.exports = { initiateChat, getChats, sendMessage };

// // // controllers/chatController.js (Fixed: Complete sendMessage with proper variable definitions and broadcast integration)
// // const Chat = require('../models/Chat');
// // const User = require('../models/User'); // For validation

// // const initiateChat = async (req, res) => {
// //   try {
// //     // Basic auth check
// //     if (!req.user || !req.user.id) {
// //       return res.status(401).json({ message: 'Unauthorized' });
// //     }

// //     const { otherUserId, initialMessage } = req.body;

// //     if (
// //       !otherUserId ||
// //       !require('mongoose').Types.ObjectId.isValid(otherUserId)
// //     ) {
// //       return res.status(400).json({ msg: 'Invalid otherUserId' });
// //     }

// //     const otherUser = await User.findById(otherUserId);
// //     if (!otherUser) {
// //       return res.status(404).json({ msg: 'User not found' });
// //     }

// //     if (req.user.id.toString() === otherUserId) {
// //       return res.status(400).json({ msg: 'Cannot chat with yourself' });
// //     }

// //     let chat = await Chat.findOne({
// //       participants: { $all: [req.user.id, otherUserId] },
// //     });

// //     if (chat) {
// //       return res.json(chat);
// //     }

// //     chat = new Chat({
// //       participants: [req.user.id, otherUserId],
// //       messages: initialMessage
// //         ? [{ text: initialMessage, sender: req.user.id, timestamp: new Date() }]
// //         : [],
// //     });
// //     await chat.save();

// //     res.status(201).json(chat);
// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({ msg: 'Server error' });
// //   }
// // };

// // const getChats = async (req, res) => {
// //   try {
// //     // Basic auth check
// //     if (!req.user || !req.user.id) {
// //       return res.status(401).json({ message: 'Unauthorized' });
// //     }

// //     const chats = await Chat.find({ participants: req.user.id })
// //       .populate('participants', 'name email role') // UPDATED: Added 'role' for frontend display (e.g., freelancer badge)
// //       .populate({ path: 'messages.sender', select: 'name' }) // Nested populate for messages
// //       .sort({ updatedAt: -1 })
// //       .select('-__v'); // Hide version key
// //     res.json(chats);
// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({ msg: 'Server error' });
// //   }
// // };

// // const sendMessage = async (req, res) => {
// //   try {
// //     // Basic auth check
// //     if (!req.user || !req.user.id) {
// //       return res.status(401).json({ message: 'Unauthorized' });
// //     }

// //     const { chatId } = req.params;
// //     const { text } = req.body;

// //     if (!text || text.trim().length === 0) {
// //       return res.status(400).json({ msg: 'Message cannot be empty' });
// //     }

// //     // FIXED: Full query and validation
// //     const chat = await Chat.findOne({ _id: chatId, participants: req.user.id });
// //     if (!chat) {
// //       return res.status(403).json({ msg: 'Not authorized for this chat' });
// //     }

// //     // FIXED: Define newMessage properly
// //     const newMessage = {
// //       text: text.trim(),
// //       sender: req.user.id,
// //       timestamp: new Date(),
// //     };

// //     // Add message and update
// //     chat.messages.push(newMessage);
// //     chat.updatedAt = new Date();
// //     await chat.save();

// //     // Populate sender details
// //     await chat.populate('messages.sender', 'name');

// //     // FIXED: Define fullMessage using populated data
// //     const fullMessage = {
// //       ...newMessage,
// //       sender: chat.messages[chat.messages.length - 1].sender, // Use populated sender
// //       chatId: chat._id,
// //     };

// //     // Broadcast via io if available (for HTTP fallback real-time)
// //     if (req.io && typeof req.io.to === 'function') {
// //       req.io.to(chat._id).emit('newMessage', fullMessage);
// //       console.log('HTTP fallback: Broadcast newMessage to chat', chat._id); // Debug
// //     }

// //     res.json({ message: fullMessage });
// //   } catch (error) {
// //     console.error('Send Message Error:', error);
// //     res.status(500).json({ msg: 'Server error' });
// //   }
// // };

// // module.exports = { initiateChat, getChats, sendMessage };

// // controllers/chatController.js (Updated: Ensure populate happens before fullMessage definition; added chatId to emit for consistency)
// const Chat = require('../models/Chat');
// const User = require('../models/User'); // For validation

// const initiateChat = async (req, res) => {
//   try {
//     // Basic auth check
//     if (!req.user || !req.user.id) {
//       return res.status(401).json({ message: 'Unauthorized' });
//     }

//     const { otherUserId, initialMessage } = req.body;

//     if (
//       !otherUserId ||
//       !require('mongoose').Types.ObjectId.isValid(otherUserId)
//     ) {
//       return res.status(400).json({ msg: 'Invalid otherUserId' });
//     }

//     const otherUser = await User.findById(otherUserId);
//     if (!otherUser) {
//       return res.status(404).json({ msg: 'User not found' });
//     }

//     if (req.user.id.toString() === otherUserId) {
//       return res.status(400).json({ msg: 'Cannot chat with yourself' });
//     }

//     let chat = await Chat.findOne({
//       participants: { $all: [req.user.id, otherUserId] },
//     });

//     if (chat) {
//       return res.json(chat);
//     }

//     chat = new Chat({
//       participants: [req.user.id, otherUserId],
//       messages: initialMessage
//         ? [{ text: initialMessage, sender: req.user.id, timestamp: new Date() }]
//         : [],
//     });
//     await chat.save();

//     res.status(201).json(chat);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ msg: 'Server error' });
//   }
// };

// const getChats = async (req, res) => {
//   try {
//     // Basic auth check
//     if (!req.user || !req.user.id) {
//       return res.status(401).json({ message: 'Unauthorized' });
//     }

//     const chats = await Chat.find({ participants: req.user.id })
//       .populate('participants', 'name email role') // UPDATED: Added 'role' for frontend display (e.g., freelancer badge)
//       .populate({ path: 'messages.sender', select: 'name' }) // Nested populate for messages
//       .sort({ updatedAt: -1 })
//       .select('-__v'); // Hide version key
//     res.json(chats);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ msg: 'Server error' });
//   }
// };

// const sendMessage = async (req, res) => {
//   try {
//     // Basic auth check
//     if (!req.user || !req.user.id) {
//       return res.status(401).json({ message: 'Unauthorized' });
//     }

//     const { chatId } = req.params;
//     const { text } = req.body;

//     if (!text || text.trim().length === 0) {
//       return res.status(400).json({ msg: 'Message cannot be empty' });
//     }

//     // Find and validate chat
//     const chat = await Chat.findOne({ _id: chatId, participants: req.user.id });
//     if (!chat) {
//       return res.status(403).json({ msg: 'Not authorized for this chat' });
//     }

//     // Create new message
//     const newMessage = {
//       text: text.trim(),
//       sender: req.user.id,
//       timestamp: new Date(),
//     };

//     // Add to chat and save
//     chat.messages.push(newMessage);
//     chat.updatedAt = new Date();
//     await chat.save();

//     // Populate sender details *after* save
//     await chat.populate('messages.sender', 'name');

//     // Build full message with populated data
//     const fullMessage = {
//       _id: newMessage._id || chat.messages[chat.messages.length - 1]._id, // Ensure _id if auto-generated
//       text: newMessage.text,
//       sender: chat.messages[chat.messages.length - 1].sender, // Populated sender
//       timestamp: newMessage.timestamp,
//       chatId: chat._id,
//     };

//     // Broadcast to room for real-time (even on HTTP)
//     if (req.io && typeof req.io.to === 'function') {
//       req.io.to(chatId).emit('newMessage', fullMessage);
//       console.log('HTTP: Broadcast newMessage to chat', chatId); // Debug
//     }

//     res.json({ success: true, message: fullMessage });
//   } catch (error) {
//     console.error('Send Message Error:', error);
//     res.status(500).json({ success: false, msg: 'Server error' });
//   }
// };

// module.exports = { initiateChat, getChats, sendMessage };

const Chat = require('../models/Chat');
const User = require('../models/User');
const mongoose = require('mongoose'); // For ObjectId validation

// Centralized auth check helper
const requireAuth = (req, res, next) => {
  if (!req.user || !req.user.id) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  next();
};

// Initiate a new chat or return existing one
const initiateChat = async (req, res) => {
  try {
    requireAuth(req, res, async () => {
      const { otherUserId, initialMessage } = req.body;

      // Validate otherUserId
      if (!otherUserId || !mongoose.Types.ObjectId.isValid(otherUserId)) {
        return res
          .status(400)
          .json({ success: false, message: 'Invalid otherUserId' });
      }

      // Fetch other user
      const otherUser =
        await User.findById(otherUserId).select('name email role');
      if (!otherUser) {
        return res
          .status(404)
          .json({ success: false, message: 'User not found' });
      }

      // Prevent self-chat
      if (req.user.id.toString() === otherUserId) {
        return res
          .status(400)
          .json({ success: false, message: 'Cannot chat with yourself' });
      }

      // Check for existing chat
      let chat = await Chat.findOne({
        participants: { $all: [req.user.id, otherUserId] },
      }).populate('participants', 'name email role');

      if (chat) {
        return res.json({ success: true, chat });
      }

      // Create new chat
      chat = new Chat({
        participants: [req.user.id, otherUserId],
        messages: initialMessage
          ? [
              {
                text: initialMessage.trim(),
                sender: req.user.id,
                timestamp: new Date(),
              },
            ]
          : [],
      });
      await chat.save();

      // Populate for response
      await chat.populate('participants', 'name email role');
      if (chat.messages.length > 0) {
        await chat.populate('messages.sender', 'name');
      }

      res.status(201).json({ success: true, chat });
    });
  } catch (error) {
    console.error('Initiate Chat Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Fetch user's chats with populated data
const getChats = async (req, res) => {
  try {
    requireAuth(req, res, async () => {
      const chats = await Chat.find({ participants: req.user.id })
        .populate('participants', 'name email role')
        .populate({ path: 'messages.sender', select: 'name' })
        .sort({ updatedAt: -1 })
        .select('-__v');

      res.json({ success: true, chats });
    });
  } catch (error) {
    console.error('Get Chats Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Send a message in a chat (HTTP endpoint with optional real-time broadcast)
const sendMessage = async (req, res) => {
  try {
    requireAuth(req, res, async () => {
      const { chatId } = req.params;
      const { text } = req.body;

      // Validate input
      if (!text || text.trim().length === 0) {
        return res
          .status(400)
          .json({ success: false, message: 'Message cannot be empty' });
      }

      if (!mongoose.Types.ObjectId.isValid(chatId)) {
        return res
          .status(400)
          .json({ success: false, message: 'Invalid chatId' });
      }

      // Fetch and validate chat access
      const chat = await Chat.findOne({
        _id: chatId,
        participants: req.user.id,
      });
      if (!chat) {
        return res
          .status(403)
          .json({ success: false, message: 'Not authorized for this chat' });
      }

      // Create and add message
      const newMessageData = {
        text: text.trim(),
        sender: req.user.id,
        timestamp: new Date(),
      };
      chat.messages.push(newMessageData);
      chat.updatedAt = new Date();
      await chat.save();

      // Populate sender details
      await chat.populate('messages.sender', 'name');

      // Build full response message (with auto-generated _id from subdoc)
      const savedMessage = chat.messages[chat.messages.length - 1];
      const fullMessage = {
        _id: savedMessage._id,
        text: savedMessage.text,
        sender: savedMessage.sender, // Populated object
        timestamp: savedMessage.timestamp,
        chatId: chat._id.toString(),
      };

      // Broadcast for real-time (if io middleware attached)
      if (req.io && typeof req.io.to === 'function') {
        req.io.to(chatId).emit('newMessage', fullMessage);
        console.log(`HTTP Broadcast: newMessage to chat ${chatId}`); // Debug log
      }

      res.json({ success: true, message: fullMessage });
    });
  } catch (error) {
    console.error('Send Message Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { initiateChat, getChats, sendMessage };
