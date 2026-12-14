let arr = [4, 4, 5];
let count = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr.includes(arr[i] + 1)) {
    count++;
  }
}

console.log(count);

// this is for counting element
