const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const multer = require('multer');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'public/images/')
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname)
    }
});
const upload = multer({ storage: storage });

const app = express();
const PORT = 4000;

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type']
}));
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static('public'));
app.use('/admin', express.static('admin'));

// GET endpoint to read projects
app.get('/api/projects', (req, res) => {
    try {
        const data = fs.readFileSync(path.join(__dirname, 'public', 'projects.json'), 'utf8');
        const projects = JSON.parse(data);
        res.json(projects);
    } catch (error) {
        res.status(500).json({ error: 'Failed to read projects' });
    }
});

// POST endpoint to upload image
app.post('/api/upload', upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }
    res.json({ imagePath: '/images/' + req.file.filename });
});

// POST endpoint to update projects
app.post('/api/projects', (req, res) => {
    try {
        const projects = req.body;
        fs.writeFileSync(path.join(__dirname, 'public', 'projects.json'), JSON.stringify(projects, null, 4));
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to save projects' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});