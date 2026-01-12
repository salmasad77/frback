const express = require("express");
const router = express.Router();
const Contact = require("../models/contact");

router.post("/contact/send", async (req, res) => {
  const message = new Contact(req.body);
  await message.save();
  res.status(201).json(message);
});

router.get("/contacts", async (req, res) => {
  const messages = await Contact.find();
  res.json(messages);
});

module.exports = router;
