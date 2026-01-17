const fibonacci = function (n) {
  if (n === 1) {
    return [0];
  }

  if (n === 2) {
    return [0,1];
  }

  const fib = fibonacci(n - 1);
  fib.push(fib[fib.length - 1] + fib[fib.length - 2]);
  return fib;
};

console.log(fibonacci(4));