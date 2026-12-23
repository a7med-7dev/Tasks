function getBudgets(arr) {
    let total = 0;

    for (let man of arr) {
        total += man.budget;
    }

    return total;
}



let mens = [
    { name: "Ahmed", age: 21, budget: 23000 },
    { name: "Ali", age: 32, budget: 40000 },
    { name: "Mohamed", age: 16, budget: 2700 }
];



console.log(getBudgets(mens));


// this is for sum of  budget 
