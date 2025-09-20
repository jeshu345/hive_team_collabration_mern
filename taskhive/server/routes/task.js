const express = require('express');
const Task = require('../models/Task');
const router = express.Router();

// Create Task
router.post('/', async (req, res) => {
  const task = new Task(req.body);
  try {
    const savedTask = await task.save();
    res.json(savedTask);
  } catch (error) {
    res.status(500).json(error);
  }
});

// Get Tasks for a board
router.get('/', async (req, res) => {
  const { boardId } = req.query;
  try {
    const tasks = await Task.find({ boardId });
    res.json(tasks);
  } catch (error) {
    res.status(500).json(error);
  }
});

// Update Task (edit or move)
router.put('/:id', async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json(error);
  }
});

// Delete Task
router.delete('/:id', async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json(error);
  }
});
// GET all boards
router.get('/', async (req, res) => {
  const boards = await Board.find();
  res.json(boards);
});

module.exports = router;
