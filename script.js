function addAmount(descriptions,Amount){
    const tbody = document.getElementsByClassName('table-body')[0];

    const tr = document.createElement('tr')

    const today = new Date();
    const formattedDate = today.toLocaleDateString(); 

    tr.innerHTML = `
    <td class="py-2 px-2">${formattedDate}</td>
            <td class="py-2 px-2">${descriptions}</td>
            <td class="py-2 px-2 font-medium ${Amount>0 ? 'text-green-500'  : 'text-red-500'}">${Amount}</td>
            <td class="text-center">
        <button class="delete-btn p-2 rounded-full hover:bg-gray-100 transition">
               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="w-5 h-5">
              <path d="M232.7 69.9L224 96L128 96C110.3 96 96 110.3 96 128C96 145.7 110.3 160 128 160L512 160C529.7 160 544 145.7 544 128C544 110.3 529.7 96 512 96L416 96L407.3 69.9C402.9 56.8 390.7 48 376.9 48L263.1 48C249.3 48 237.1 56.8 232.7 69.9zM512 208L128 208L149.1 531.1C150.7 556.4 171.7 576 197 576L443 576C468.3 576 489.3 556.4 490.9 531.1L512 208z">
             </svg>
           </button>
          </td>
    
    `;
    tbody.appendChild(tr);

    const deleteBtn = tr.getElementsByClassName('delete-btn')[0];
    deleteBtn.addEventListener('click', function(){
        

       let Income = parseFloat(document.getElementById('income').innerText);
       let Expense = parseFloat(document.getElementById('expense').innerText);
       let Total = parseFloat(document.getElementById('total').innerText);

        if(Amount > 0){
            Income = Income - Amount;
            Total = Total - Amount;
        }
        else{
            Expense = Expense - Math.abs(Amount);
            Total = Total - Amount;
        }
        document.getElementById('income').innerText = Income.toFixed(2);
        document.getElementById('expense').innerText = Expense.toFixed(2);
        document.getElementById('total').innerText = Total.toFixed(2);
        tr.remove();
        
    });


}

document.getElementById('button')
.addEventListener('click',function(e){
    e.preventDefault();

    const descriptions =  document.getElementById('description').value
    const Amount = parseFloat(document.getElementById('amount').value)


    const Income = parseFloat(document.getElementById('income').innerHTML)
    const Expense = parseFloat(document.getElementById('expense').innerHTML)
    const Total = parseFloat(document.getElementById('total').innerHTML)


    if(descriptions === "" || isNaN(Amount)){
        alert('Fill the input form')
        return; 
    }

    else if(Amount > 0){
        const totalIncome = Amount + Income;
       document.getElementById('income').innerText = totalIncome.toFixed(2);

       const totalBalance = Amount + Total;
       document.getElementById('total').innerText = totalBalance.toFixed(2);

    }

   else if(Amount < 0){

      const totalExpense = Math.abs(Amount) + Expense;
       document.getElementById('expense').innerText = totalExpense.toFixed(2);

       const totalBalance = Amount + Total;
       document.getElementById('total').innerText = totalBalance.toFixed(2);

       
    }

    addAmount(descriptions,Amount);

    document.getElementById('description').value = "";
    document.getElementById('amount').value = "";
    
})


