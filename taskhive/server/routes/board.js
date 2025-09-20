const express = require('express');
const Board = require('../models/Board');
const Task = require('../models/Task');
const router = express.Router();

// Create Board
router.post('/', async (req, res) => {
  const board = new Board({ title: req.body.title });
  try {
    const savedBoard = await board.save();
    res.json(savedBoard);
  } catch (error) {
    res.status(500).json(error);
  }
});

// Get All Boards
router.get('/', async (req, res) => {
  const boards = await Board.find();
  res.json(boards);
});

// Delete Board and related Tasks
router.delete('/:id', async (req, res) => {
  try {
    await Board.findByIdAndDelete(req.params.id);
    await Task.deleteMany({ boardId: req.params.id });
    res.status(200).json({ message: 'Board and related tasks deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET all boards
router.get('/', async (req, res) => {
  const boards = await Board.find();
  res.json(boards);
});

module.exports = router;
