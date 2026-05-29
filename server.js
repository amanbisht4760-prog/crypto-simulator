const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

let wallets = {
    Aman: 1000,
    Rahul: 500,
    Neha: 700
};

let transactions = [];

app.get('/wallets', (req, res) => {
    res.json(wallets);
});

app.get('/transactions', (req, res) => {
    res.json(transactions);
});

app.post('/send', (req, res) => {

    const { from, to, amount } = req.body;

    if (!wallets[from]) {
        return res.json({
            success: false,
            message: "Sender wallet not found"
        });
    }

    if (wallets[from] < Number(amount)) {
        return res.json({
            success: false,
            message: "Insufficient balance"
        });
    }

    if (!wallets[to]) {
        wallets[to] = 0;
    }

    wallets[from] -= Number(amount);
    wallets[to] += Number(amount);

    const tx = {
        from,
        to,
        amount,
        timestamp: new Date()
    };

    transactions.push(tx);

    res.json({
        success: true,
        message: "Transaction Successful",
        transaction: tx
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});