// Task 1. Group Array Elements by Key (reduce)
const users = [
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 30 },
  { name: 'Charlie', age: 25 },
  { name: 'David', age: 30 },
  { name: 'Eve', age: 35 },
];

const groupedUsers = users.reduce((acc, user) => {
  const age = user.age;
  if (!acc[age]) {
    acc[age] = [];
  }
  acc[age].push(user);
  return acc;
}, {});


console.log('----Task 1. Group Array Elements by Key (reduce)----');
console.log(groupedUsers);
// End of Task 1.

// Task 2. Sort Objects by Nested Key (sort)
const products = [
  { id: 1, name: 'Apple', price: 1.5 },
  { id: 2, name: 'Banana', price: 1.2 },
  { id: 3, name: 'Cherry', price: 2.0 },
  { id: 4, name: 'Date', price: 1.8 },
];

const sortedProducts = products.sort((a, b) => {return a.price - b.price});

console.log('----Task 2. Sort Objects by Nested Key (sort)----');
console.log(sortedProducts);
// End of Task 2.

// Task 3. Unique Values, Merge Arrays and Sort (concat, Set, flat, sort)
const arr1 = [1, 2, 3, 4];
const arr2 = [3, 4, 5, 6];
const arr3 = [5, 6, 7, 8];

const mergedArrays1 = [...arr1, ...arr2, ...arr3].sort((a,b) => a - b);
const uniqueValues = [...new Set(mergedArrays1)];

console.log('----Task 3. Unique Values, Merge Arrays and Sort (concat, Set, flat, sort)----');
console.log(uniqueValues);
// End of Task 3.

// Task 4. Count Frequency of Elements (reduce)
const fruits = ['apple', 'banana', 'orange', 'apple', 'apple', 'banana'];

const frequency = fruits.reduce((acc, item) => {
  acc[item] = (acc[item] || 0) + 1;
  return acc;
}, {});

console.log('----Task 4. Count Frequency of Elements (reduce)----');
console.log(frequency);
// End of Task 4.

// Task 5. Remove Elements While Preserving Order (filter)
const nums = [1, 2, 3, 4, 5, 6, 7, 8];

const filteredArray = nums.filter((item, index) => {
  return item % 2 === 0;
});

console.log('----Task 5. Remove Elements While Preserving Order (filter)----');
console.log(filteredArray);
// End of Task 5.

// Task 6. Convert Array to Object with Unique Keys (reduce)
const usersArray = [  { id: 1, name: 'Alice' },  { id: 2, name: 'Bob' },  { id: 3, name: 'Charlie' }];

const usersObject = usersArray.reduce((acc, user) => {
  acc[user.id] = user;
  return acc;
}, {});

console.log('----Task 6. Convert Array to Object with Unique Keys (reduce)----');
console.log(usersObject);
// End of Task 6.

// Task 7. Generate Matrix from 1D Array (slice)
const task7 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const matrix = [];

for (let i = 0; i < task7.length; i += 3) {
    matrix.push(task7.slice(i, i + 3));
}

console.log('----Task 7. Generate Matrix from 1D Array (slice)----');
console.log(matrix);
// End of Task 7.

// Task 8. Parse JSON String and Sort Objects (JSON.parse, sort)
const jsonString = '[{"name": "Bob", "age": 25}, {"name": "Alice", "age": 30}, {"name": "Charlie", "age": 20}]';
const parsedJson = JSON.parse(jsonString).sort((a, b) => a.age - b.age);

console.log('----Task 8. Parse JSON String and Sort Objects (JSON.parse, sort)----');
console.log(parsedJson);
// End of Task 8.

// Task 9. Merge Two Arrays of Objects by Key (reduce, find)
const array1 = [
    { id: 1, name: 'Alice', age: 25 },
    { id: 2, name: 'Bob', age: 30 }
];

const array2 = [
    { id: 1, city: 'New York' },
    { id: 2, city: 'Los Angeles' }
];

const mergedArrays2 = array1.reduce((acc, item1) => {
    const item2 = array2.find(el => el.id === item1.id);
    if (item2) {
        acc.push({ ...item1, city: item2.city });
    }
    return acc;
}, []);

console.log('----Task 9. Merge Two Arrays of Objects by Key (reduce, find)----');
console.log(mergedArrays2);
// End of Task 9.

// Task 10. Count Unique Objects in Array (reduce)
const users2 = [
    { name: 'Alice', city: 'New York' },
    { name: 'Bob', city: 'Los Angeles' },
    { name: 'Alice', city: 'New York' },
    { name: 'Charlie', city: 'Los Angeles' }
];

const nameCount = users2.reduce((acc, user) => {
    acc[user.name] = (acc[user.name] || 0) + 1;
    return acc;
}, {});

console.log('----Task 10. Count Unique Objects in Array (reduce)----');
console.log(nameCount);
// End of Task 10.
