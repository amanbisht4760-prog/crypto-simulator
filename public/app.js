async function loadWallets() {

    const res = await fetch('/wallets');

    const data = await res.json();

    document.getElementById('wallets').innerText =
        JSON.stringify(data, null, 2);
}

async function loadTransactions() {

    const res = await fetch('/transactions');

    const data = await res.json();

    document.getElementById('transactions').innerText =
        JSON.stringify(data, null, 2);
}

async function sendTransaction() {

    const from = document.getElementById('from').value;
    const to = document.getElementById('to').value;
    const amount = document.getElementById('amount').value;

    const res = await fetch('/send', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            from,
            to,
            amount
        })
    });

    const data = await res.json();

    alert(data.message);

    loadWallets();
    loadTransactions();
}

loadWallets();
loadTransactions();