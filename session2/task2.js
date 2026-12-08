let num1 = 8;
let num2 = 12;
let gcd = 1;
for (let i = 1; i <= Math.min(num1, num2); i++) {
  if (num1 % i == 0 && num2 % i == 0) {
    gcd = i;
  }
}
console.log(gcd);

// this is for the  =>   GCD
