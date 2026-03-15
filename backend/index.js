const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');

const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

//routes
const gameRoutes = require('./routes/game');
app.use('/game', gameRoutes);

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});