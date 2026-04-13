const Message = require("../models/Message");

exports.sendMessage = async (req, res) => {
  const msg = new Message({
    senderId: req.user.id,
    receiverId: req.body.receiverId,
    content: req.body.content
  });

  await msg.save();
  res.json(msg);
};

exports.getMessages = async (req, res) => {
  const msgs = await Message.find({
    $or: [
      { senderId: req.user.id },
      { receiverId: req.user.id }
    ]
  });

  res.json(msgs);
};