let x = 3;
let y = 12;
let sum = 0;
let start = Math.min(x, y);
let end = Math.max(x, y);
for (let i = start + 1; i < end; i++) {
  if (i % 2 != 0) {
    sum += i;
  }
}
console.log(sum);

// this is for =>  odd nums between two nums
