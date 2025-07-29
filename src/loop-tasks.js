// Task 1. Output Prime Numbers up to N

const n = 25;

const getPrimeNumbers = (n) => {
    const primes = [];
    for (let i = 2; i <= n; i++) {
        if (isPrime(i)) {
            primes.push(i);
        }

        if (primes.length === 10) {
            break;
        }
    }
    return primes;
}

const isPrime = (n) => {
    if (n <= 1) {
        return false;
    }
    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}

console.log('Task 1. Output Prime Numbers up to N')
console.log('Prime numbers up to ' + n + ':')
console.log(getPrimeNumbers(n));

// End of Task 1.

// Task 2. Filtering Nested Objects
const objects = [
    {
        "object1": {
            "key1": "value1",
            "key2": "value2",
            "key3": "value3",
        },
        "object2": {
            "key1": "value1",
            "key2": "value2",
        }
    },
    {
        "object1": {
            "key1": "value1",
            "object2": {
                stop: true,
            },
            "key2": "value2",
        },
        "object2": {
            "key1": "value1",
        }
    },
    {
        "object1": {
            "key1": "value1"
        }
    }
];

const hasStop = (obj) => {
    for (const key in obj) {
        if (typeof obj[key] === 'object' && obj[key] !== null) {
            if (obj[key].stop === true) {
                return true;
            }
            if (hasStop(obj[key])) {
                return true;
            }
        }
    }
    return false;
};

console.log('Task 2. Filtering Nested Objects')
console.log('Objects:');

let isStop = false;

for (const object of objects) {
    if (isStop) {
        break;
    }

    for (const key in object) {
        if (hasStop(object[key])) {
            isStop = true;
            console.log(object[key]);
            break;
        }
    }
}
// End of Task 2.

// Task 3. Skipping Numbers by a Specific Rule
const isQuadratic = (n) => {
    for (let i = 1; i * i <= n; i++) {
        if (i * i === n) {
            return true;
        }
    }
    return false;
}

const numbers = [];

for (let i = 0; i <= 100; i++) {
    if (isQuadratic(i)) {
        continue;
    }
    numbers.push(i);
}

console.log('Task 3. Skipping Numbers by a Specific Rule')
console.log('Numbers:');
console.log(numbers);
// End of Task 3.

// Task 4. Sum of Digits Until Condition is Met
console.log('Task 4. Sum of Digits Until Condition is Met');

let number;
let sum = 0;
let isBig = false;

do {
    if (isBig) {
        break;
    }
    const input = prompt('Enter a number');
    number  = parseInt(input);

    if (isNaN(number)) {
        alert('Please enter a number');
    } else {
        while (number > 0) {
            const digit = number % 10;
            sum += digit;
            number = Math.floor(number / 10);

            if (sum > 50) {
                isBig = true;
                console.log('Sum is more than 50');
                break;
            }
        }
    }

} while (true);
// End of Task 4.

// Task 5. Merging Arrays with Skipped Elements
const array1 = [1, 2, 3, 4, 5];
const array2 = [6, 7, 8, 9, 10, 11, 12];

const array3 = [];
for (const num of [ ...array1, ...array2 ]) {
    if (num % 3 === 0) {
        continue;
    }
    array3.push(num);
}

console.log('Task 5. Merging Arrays with Skipped Elements')
console.log('Array 3:');
console.log(array3);
// End of Task 5.

// Task 6. Double Nesting with Early Exit
const array4 = [
    [6, 5, 2, 3],
    [4, 5, 7, 6, 8, 1],
    [8, 10, 7, 4],
];

const array5 = [];
for (const array of array4) {
    let isBreak = false;
    for (const num of array) {
        if (num % 7 === 0) {
            isBreak = true;
            break;
        }
        array5.push(num);
    }

    if (isBreak) {
        break;
    }
}

console.log('Task 6. Double Nesting with Early Exit')
console.log('Array 5:');
console.log(array5);
// End of Task 6.

// Task 7. Search for a Word in Texts
const texts = {
    "text1": "Hello world!",
    "text2": "Hello world!",
    "text3": "Hello world!",
    "object1": {
        "text4": "Hello world!!",
        "object2": {
            "text5": "Hello world!!",
            "text6": "Hello world!!, Javascript is awesome!",
        },
    } ,
    "text7": "Hello world!!",
    "text8": "Hello world",
}

console.log('Task 7. Search for a Word in Texts')

const searchWord = (word, obj) => {
    for (const key in obj) {
        const value = obj[key];
        if (typeof value === 'string' && value.includes(word)) {
            console.log('Found word: ' + word);
            console.log('Text: ' + value);
            return;
        }

        if (typeof value === 'object' && value !== null) {
            searchWord(word, value);
        }
    }
}

console.log('Search for word "Javascript" in texts:');
searchWord('Javascript', texts);
// End of Task 7.

// Task 8. Check for Palindromes in an Array of Strings
const strings = [
    'abb1a',
    'ab2ccba',
    'asqc',
    'abba',
    'fsdfsdfsdg',
    'fsdfefsvsg',
    'sdffds',
    'asqsx',
    'ab2ccbabcc2ba',
    'abb1a',
    'ab2ccba',
    'asqc',
    'abba',
    'fsdfsdfsdg',
    'fsdfefsvsg',
    'sdffds',
    'asqsx',
    'ab2ccbabcc2ba'
];

const isPalindrome = (str) => {
    return str === str.split('').reverse().join('');
}

let i = 0;
const palindromes = [];
while (i < strings.length) {
    if (palindromes.length === 3) {
        break;
    }
    if (isPalindrome(strings[i])) {
        palindromes.push(strings[i]);
    }
    i++;
}

console.log('Task 8. Check for Palindromes in an Array of Strings')
console.log('Palindromes:');
console.log(palindromes);

// End of Task 8.

// Task 9. Random Search in an Array
console.log('Task 9. Random Search in an Array')
const length = 100;
const setNumbers = new Set();

while (setNumbers.size < length) {
    setNumbers.add(Math.floor(Math.random() * length) + 1);
}

const array = Array.from(setNumbers);

const setIndexes = new Set();

do {
    const index = Math.floor(Math.random() * array.length);

    if (setIndexes.has(index)) {
        continue;
    }

    if (array[index] % 17 === 0) {
        console.log('Array:');
        console.log(array);
        console.log('First number divisible by 17:');
        console.log(array[index]);
        break;
    }

    setIndexes.add(index);

} while (setIndexes.size < array.length);
// End of Task 9.

// Task 10. Reverse a String Using Loops
const string1 = 'Hello world! JavaScript is awesome!';
const string2 = 'Hello';

const reverseString = (str) => {
    if (str.length >= 10) {
        return 'Too long string';
    }

    let reversed = '';

    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}

console.log('Task 10. Reverse a String Using Loops')
console.log('Reverse string:');
console.log(reverseString(string1));
console.log(reverseString(string2));
// End of Task 10.
