const express = require("express");
const router = express.Router();
const Skill = require("../models/skill");

router.post("/skills/create", async (req, res) => {
  const skill = new Skill(req.body);
  await skill.save();
  res.status(201).json(skill);
});

router.get("/skills", async (req, res) => {
  const skills = await Skill.find();
  res.json(skills);
});

router.put("/skills/:id", async (req, res) => {
  const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(skill);
});

router.delete("/skills/:id", async (req, res) => {
  await Skill.findByIdAndDelete(req.params.id);
  res.json({ message: "Skill deleted " });
});

module.exports = router;
