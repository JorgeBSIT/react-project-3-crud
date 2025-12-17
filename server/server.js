import express from 'express';
import mysql2 from 'mysql2';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql2.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'crud'
});

db.connect(err => {
    if (err) {
        console.error('Database connection failed:', err);
        return;
    }
    console.log('Connected to database.');
});

app.get('/', (req, res) => {
    const sql = 'SELECT * FROM student';
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error querying database:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.json(results);
    });
});

app.post('/student', (req, res) => {
    const sql = "INSERT INTO student (name, course, email, phone) VALUES (?, ?, ?, ?)";
    const values = [req.body.name, req.body.course, req.body.email, req.body.phone];
    db.query(sql, values, (err, result) => {
        if(err) {
            return res.status(500).json({ error: "Error in the server." });
        }
        return res.json({ message: "Student added successfully" });
    });
});

app.listen(8800, () => {
    console.log('Server is running on port 8800');
});