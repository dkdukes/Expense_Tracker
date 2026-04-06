//class expense
let clientDesc = document.getElementById("desc");
let clientAmount = document.querySelector("#amount");
let clientCategory = document.getElementById("category");
let submit = document.getElementById("btnSubmit");
let ulItems = document.getElementById("Items");
let filter = document.getElementById("filter");
let totalExpe = document.getElementById("total");
// console.log(clientDesc);
class Expense {
  constructor(description, amount, category) {
    this.description = description;
    this.amount = amount;
    this.category = category;
  }

  AddExpense() {
    if(clientCategory.value==="null"){
       alert("Please choose a Category!");
    }
    else{
       let count = 0;
    for (let i = 0; i < localStorage.length; i++) {
      count++;
    }
    const listItems = {
      desc: this.description,
      amount: this.amount,
      category: this.category,
    };
    localStorage.setItem(count, JSON.stringify(listItems));
    }
   
     
    
  }

  GetExpense() {
    ulItems.innerHTML = "";
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      const items = localStorage.getItem(key);
      if (!items) continue;
      const item = JSON.parse(items);

      let li = document.createElement("li");
      li.className = "flex gap-2 justify-between mb-4 bg-gray-200 px-3 py-2";
      li.innerHTML = `<span class=basis-3/6>${item.desc}</span>
            <span class=basis-1/6>${item.amount}</span>
            <span class=basis-2/6>${item.category}</span>
            <button class="basis-1/6 bg-red-300 hover:bg-red-400 px-3 py-2" data-key="${key}">Delete</button>`;

      ulItems.appendChild(li);
    }
  }
  GetTotal() {
    totalExpe.innerHTML="";
    let total = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      const items = localStorage.getItem(key);
      if (!items) continue;
      try {
        const item = JSON.parse(items);
        if (item.amount) {
          total += Number(item.amount);
        }
      } catch (error) {
        console.log(`An error detected at ${key}`);
      }
    }
    let p = document.createElement("p");
    p.className="bg-red-400 text-center text-2xl max-w-2xl px-3 py-2 font-semibold font-serif mx-auto text-white mt-4 mb-6"
    p.innerHTML = `Total Expense: ${total}`;
    totalExpe.appendChild(p);
  }
}

class CategoryFilter extends Expense {
  GetExpense() {
    filter.addEventListener("change", function () {
      const value = filter.value;
      //clear items
      ulItems.innerHTML = "";
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        const items = localStorage.getItem(key);
        const item = JSON.parse(items);
        //display all the items
        if (value === "all") {
          let li = document.createElement("li");
          li.className =
            "flex gap-2 justify-between mb-4 bg-gray-200 px-3 py-2";
          li.innerHTML = `<span class=basis-3/6>${item.desc}</span>
            <span class=basis-1/6>${item.amount}</span>
            <span class=basis-2/6>${item.category}</span>
            <button class="basis-1/6 bg-red-300 hover:bg-red-400 px-3 py-2" data-key="${key}">Delete</button>`;

          ulItems.appendChild(li);
        }
        //check if they are the same
        if (item.category === value) {
          let li = document.createElement("li");
          li.className =
            "flex gap-2 justify-between mb-4 bg-gray-200 px-3 py-2";
          li.innerHTML = `<span class=basis-3/6>${item.desc}</span>
            <span class=basis-1/6>${item.amount}</span>
            <span class=basis-2/6>${item.category}</span>
            <button class="basis-1/6 bg-red-300 hover:bg-red-400 px-3 py-2" data-key="${key}">Delete</button>`;

          ulItems.appendChild(li);
        }
      }
    });
    const expTotal = new Expense();
    expTotal.GetTotal();
  }
}

submit.addEventListener("click", function () {
  let description = clientDesc.value;
  let amount = clientAmount.value;
  let category = clientCategory.value;
  const expense1 = new Expense(description, amount, category);
  expense1.AddExpense();
  const expTotal = new Expense();
    expTotal.GetTotal();
    const getExp1=new Expense();
    getExp1.GetExpense();
});


ulItems.addEventListener("click", function (event) {
  if (event.target.tagName === "BUTTON") {
    const key = event.target.getAttribute("data-key");
    localStorage.removeItem(key);

    const expense2 = new Expense();
    expense2.GetExpense();
  }
});
const filter1 = new Expense();
filter1.GetExpense();
const getExp=new CategoryFilter();
getExp.GetExpense();

