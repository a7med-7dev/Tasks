function capArr(arr){
    return arr.map(name => {
      return  name[0].toUpperCase() + name.slice(1).toLowerCase()
    })
}



console.log(capArr(["ahmed","ali","mona"]));
console.log(capArr(["MOHAMED","OMAR","mona"]));

// This is for => capitalize the Names


