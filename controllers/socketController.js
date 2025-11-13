const Chat = require('../models/Chat');

const setupSocket = (io) => {
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('joinChat', (chatId) => {
      socket.join(chatId);
      console.log(`User ${socket.id} joined chat ${chatId}`);
    });

    socket.on('sendMessage', async (data) => {
      // data: { chatId, sender (userId), text }
      try {
        const { chatId, sender, text } = data;

        if (!text || text.trim().length === 0) {
          socket.emit('error', { msg: 'Message cannot be empty' });
          return;
        }

        // Verify sender is participant (quick check)
        const chat = await Chat.findOne({ _id: chatId, participants: sender });
        if (!chat) {
          socket.emit('error', { msg: 'Not authorized for this chat' });
          return;
        }

        // Save message
        const newMessage = {
          text: text.trim(),
          sender,
          timestamp: new Date(),
        };
        await Chat.findByIdAndUpdate(chatId, {
          $push: { messages: newMessage },
          updatedAt: new Date(),
        });

        // Populate sender name for emit
        const updatedChat = await Chat.findById(chatId).populate(
          'messages.sender',
          'name',
        );
        const populatedMessage =
          updatedChat.messages[updatedChat.messages.length - 1];

        // Broadcast to chat room
        io.to(chatId).emit('newMessage', {
          ...newMessage,
          senderName: populatedMessage.sender.name,
        });
      } catch (error) {
        console.error(error);
        socket.emit('error', { msg: 'Server error' });
      }
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};

module.exports = { setupSocket };
