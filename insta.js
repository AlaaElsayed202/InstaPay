let balanceSpan = document.querySelector("#BalanceSpan");
let input = document.querySelector('input');
let balance = 80000;
let table = document.querySelector("table tbody");

let history = [];

let showHistory = () => {
   table.innerHTML = '';
   history.forEach((el, index) => {
      let row = `
        <tr>
          <td>${index + 1}</td>
          <td>${el.Date}</td>
          <td>${el.Before}</td>
          <td>${el.amount}</td>
          <td>${el.type}</td>
          <td>${el.after}</td>
        </tr>
      `;
      table.innerHTML += row;
   });
}

let showBalance = () => {
   balanceSpan.innerText = balance;
}

let deposit = () => {
   let amount = +input.value;
   
   if(amount <= 0 || isNaN(amount)) {
      alert('Enter a correct amount!');
      return;
   }
   
   let newTransaction = {
      Date: new Date().toLocaleString('en-GB'),
      Before: balance,
      type: 'deposit',
      amount: amount,
      after: balance + amount
   };
   
   history.push(newTransaction);
   balance += amount;
   showHistory();
   showBalance();
   input.value = '';
};

let withdraw = () => {
   let amount = +input.value;
   
   if(amount <= 0 || isNaN(amount)) {
      alert('Enter a correct amount!');
      return;
   }
   
   if(amount <= balance) {
      let newTransaction = {
         Date: new Date().toLocaleString('en-GB'),
         Before: balance,
         type: 'withdraw',
         amount: amount,
         after: balance - amount
      };
      
      history.push(newTransaction);
      balance -= amount;
      showHistory();
      showBalance();
      input.value = '';
   } else {
      alert('Insufficient balance!');
   }
}

