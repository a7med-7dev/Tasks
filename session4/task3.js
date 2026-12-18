function finNemo(sentence) {
  let arr = sentence.split(" ");
  if (arr.includes("Nemo")) {
    return `I found Nemo at ${arr.indexOf("Nemo") + 1}!`;
  } else {
    return "I can't find Nemo";
  }
}

console.log(finNemo("Nemo is me"));
console.log(finNemo("neMo is me"));



// this is for => finding Nemo
