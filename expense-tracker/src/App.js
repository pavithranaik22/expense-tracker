import axios from 'axios';
import './App.css';
import { useState, useEffect } from 'react';

import Header from './components/Header';
import Balance from './components/Balance';
import IncomeExpenses from './components/IncomeExpenses';
import TransactionList from './components/TransactionList';
import AddTransaction from './components/AddTransaction';

function App() {

  const [transactions, setTransactions] = useState([]);

  // FETCH DATA FROM BACKEND
  useEffect(() => {

    axios
      .get('http://localhost:5000/transactions')
      .then((response) => {
        setTransactions(response.data);
      });

  }, []);

  // ADD TRANSACTION
  const addTransaction = async (transaction) => {

    await axios.post(
      'http://localhost:5000/transactions',
      transaction
    );

    setTransactions([...transactions, transaction]);
  };

  // DELETE TRANSACTION
  const deleteTransaction = async (id) => {

    await axios.delete(
      `http://localhost:5000/transactions/${id}`
    );

    setTransactions(
      transactions.filter(
        (transaction) => transaction.id !== id
      )
    );
  };

  return (
    <div className="container">
      <Header />
      <Balance transactions={transactions} />
      <IncomeExpenses transactions={transactions} />

      <TransactionList
        transactions={transactions}
        deleteTransaction={deleteTransaction}
      />

      <AddTransaction addTransaction={addTransaction} />
    </div>
  );
}

export default App;