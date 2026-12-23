function freeShipping(order) {
    let total = 0;

    for (let price of Object.values(order)){
        total += price;
    }

    return total > 50;
}


const shopFree={
    shampoo:10,
    lab:40,
    phone:20
}

console.log(freeShipping(shopFree));


// this is for online shopping
