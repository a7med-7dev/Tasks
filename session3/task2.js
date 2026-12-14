let arr = [1, 2, 0, 4, 0, 5, 6];

for (let i = 0; i < arr.length; i++) {
  if (arr[i] === 0) {
    arr.splice(0, i, ...arr.slice(0, i).reverse());
  }
}

console.log(arr.join(" "));

// this is for reversing
