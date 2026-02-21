const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || '0.0.0.0';

app.use(cors());
app.use(express.json());

app.get('/api/data', (req, res) => {
    res.json({ message: 'Hello from the Backend!', timestamp: new Date() });
});

app.listen(PORT, HOST, () => {
    console.log(`Backend server is running on http://${HOST}:${PORT}`);
});
