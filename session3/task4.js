let arr = [1, 2, 3, 4, 5];

let left = 0;
let right = arr.length - 1;
let result = [];

while (left <= right) {
  result.push(arr[left]);
  left++;

  if (left <= right) {
    result.push(arr[right]);
    right--;
  }
}

console.log(result.join(" "));

// this is for front-end
