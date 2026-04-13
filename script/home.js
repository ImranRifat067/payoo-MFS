document.getElementById('add-money-btn').addEventListener('click', function(e){
    e.preventDefault();
    const bank = document.getElementById('select-bank').value;
    const bankAccount = document.getElementById("bank-account").value;
    const addAmount = parseInt(document.getElementById('add-amount').value);
    const pinNub = document.getElementById('pin-num').value;

    // console.log(bank," ",bankAccount," ", addAmount," ",pinNub);
    const currentBalance = parseInt(document.getElementById('available-balance').innerText);

    const newCurrentBalance = currentBalance + addAmount ;
    console.log(currentBalance);

    document.getElementById('available-balance').innerText = newCurrentBalance;

})