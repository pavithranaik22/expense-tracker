const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Pavithra@123',
  database: 'expense_tracker'
});

db.connect((err) => {
  if(err){
    console.log(err);
  } else {
    console.log('MySQL Connected');
  }
});

app.get('/', (req, res) => {
  res.send('Backend Running');
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});

app.get('/transactions', (req, res) => {

  const sql = 'SELECT * FROM transactions';

  db.query(sql, (err, result) => {

    if(err){
      res.send(err);
    } else {
      res.json(result);
    }

  });

});

app.post('/transactions', (req, res) => {

  const { text, amount } = req.body;

  const sql =
    'INSERT INTO transactions(text, amount) VALUES (?, ?)';

  db.query(sql, [text, amount], (err, result) => {

    if(err){
      res.send(err);
    } else {
      res.send('Transaction Added');
    }

  });

});

app.delete('/transactions/:id', (req, res) => {

  const sql =
    'DELETE FROM transactions WHERE id=?';

  db.query(sql, [req.params.id], (err, result) => {

    if(err){
      res.send(err);
    } else {
      res.send('Transaction Deleted');
    }

  });

});

