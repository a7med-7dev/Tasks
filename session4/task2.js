function isPrefix(word, prefix) {
  prefix = prefix.slice(0, -1);
  return word.startsWith(prefix);
}
function isSuffix(word, suffix) {
  suffix = suffix.slice(1);
  return word.endsWith(suffix);
}

console.log(isPrefix("automation", "auto-"));
console.log(isSuffix("arachnophobia", "-phobia"));
console.log(isPrefix("retrospect", "sub-"));
console.log(isSuffix("vocation", "-logy"));





// this is for => suffix && prefix

