const express = require('express');
const fs = require('fs');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const FILE = './data.json';

app.get('/contacts', (req, res) => {
    const data = JSON.parse(fs.readFileSync(FILE));
    res.json(data);
});

app.post('/contacts', (req, res) => {
    const newData = req.body;
    const data = JSON.parse(fs.readFileSync(FILE));

    data.push(newData);
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));

    res.send("Data Saved");
});

app.listen(3000, () => console.log("Server running on port 3000"));
