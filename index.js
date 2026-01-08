// Problem 1: Reverse a String

const reverseString = (a) => {
  return a.split("").reverse().join("");
};

const a = "hello";
console.log(reverseString(a));


// Problem 2: Count Vowels in a String

const countVowels = (bs) => {
  let vowels = "aeiou";
  let count = 0;

  for (let b of bs.toLowerCase()) {
    if (vowels.includes(b)) {
      count++;
    }
  }
  return count;
};

const bs = "programming";
console.log(countVowels(bs)); 


// Problem 3: Check for Palindrome

const palindrome = (c) => {
  const reversed = c.split("").reverse().join("");
  return c === reversed;
};

const c = "madam";
console.log(palindrome(c));


// Problem 4: Find the Maximum Number

const findMax = (maximum) => {
  let max = maximum[0];

  for (let num of maximum) {
    if (num > max) {
      max = num;
    }
  }
  return max;
};

const maximum = [5, 1, 9, 3];
console.log(findMax(maximum));


// Problem 5: Remove Duplicates from an Array

const removeDuplicates = (d) => {
  let newArray = [];

  for (let num of d) {
    if (!newArray.includes(num)) {
      newArray.push(num);
    }
  }
  return newArray;
};

const duplicateNumbers = [1, 2, 2, 3, 4, 4];
console.log(removeDuplicates(duplicateNumbers));


// Problem 6: Sum of All Numbers in an Array

const sumNumbers = (e) => {
  let sum = 0;

  for (let num of e) {
    sum += num;
  }
  return sum;
};

const e = [1, 2, 3, 4];
console.log(sumNumbers(e));


// Problem 7: Find Even Numbers in an Array

const findEvenNumbers = (f) => {
  let evenNumbers = [];

  for (let num of f) {
    if (num % 2 === 0) {
      evenNumbers.push(num);
    }
  }
  return evenNumbers;
};

const oldEven = [1, 2, 3, 4, 5, 6];
console.log(findEvenNumbers(oldEven));


// Problem 8: Capitalize First Letter of Each Word

const capitalizeWords = (g) => {
  let words = g.split(" ");

  let result = words.map((word) => {
    return word[0].toUpperCase() + word.slice(1);
  });

  return result.join(" ");
};

const oldWorld = "hello world";
console.log(capitalizeWords(oldWorld));


// Problem 9: Find the Factorial of a Number (USING LOOP)

const factorial = (num) => {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
};

const newFactorial = 5;
console.log(factorial(newFactorial));


// Problem 10: PingPong Challenge

const pingPong = () => {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
};

pingPong();
