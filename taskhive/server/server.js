require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

mongoose.connect("mongodb://localhost:27017/taskhive")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

const boardRoutes = require('./routes/board');
const taskRoutes = require('./routes/task');

app.use('/api/boards', boardRoutes);
app.use('/api/tasks', taskRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
