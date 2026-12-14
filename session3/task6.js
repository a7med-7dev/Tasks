let arr = [5, 6, 2, 3, 2];

let min = arr[0];
let pos = 1;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] < min) {
    min = arr[i];
    pos = i + 1;
  }
}

console.log(min, pos);

// this is for lowest number
