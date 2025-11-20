const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

const directoryPath = path.join(__dirname, "files");

// Ensure the directory exists
if (!fs.existsSync(directoryPath)) {
    fs.mkdirSync(directoryPath);
}

app.post("/api/files", (req, res) => {
    const { filename } = req.body;

    if (!filename) {
        return res.status(400).json({ error: "Filename is required" });
    }

    const filePath = path.join(directoryPath, filename);

    fs.writeFile(filePath, "", (err) => {
        if (err) {
            console.error("Error creating file:", err);
            return res.status(500).json({ error: "Unable to create file" });
        }
        res.status(201).json({ message: "File created successfully" });
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
