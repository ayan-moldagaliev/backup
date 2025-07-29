// Task 1. Typing Simple Types
const myNumber: number = 10;
const myString: string = 'Hello';
const myBoolean: boolean = true;

console.log(myNumber, myString, myBoolean);
// End of Task 1.

// Task 2. Typing an Object
interface Person {
    name: string;
    age: number;
    isActive: boolean;
}

const person: Person = {
    name: 'John',
    age: 30,
    isActive: true
};

console.log(person);
// End of Task 2.

// Task 3. Typing a Function with Parameters and Return Value
const sum = (a: number, b: number):number => a + b;
console.log(sum(1, 2));
// End of Task 3.

// Task 4. Typing an Array
const numbers: Array<number> = [1, 2, 3];
console.log(numbers);
// End of Task 4.

// Task 5. Using Generics
const getFirstElement = <T>(array: T[]) : T => array[0];
const myStrings: string[] = ['Hello', 'World'];
console.log(getFirstElement(numbers));
console.log(getFirstElement(myStrings));
// End of Task 5.

// Task 6. Typing a Class
class Car {
    public make: string;
    public model: string;
    public year: number;

    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    getCarInfo(): string {
        return `${this.make} ${this.model} ${this.year}`;
    }
}

const myCar = new Car('Japan', 'Camry', 2019);
console.log(myCar.getCarInfo());
// End of Task 6.

// Task 7. Typing Functions with Optional Parameters
const sayHello = (name: string, age?: number): string => {
    return `Hello, my name is ${name}` + (age ? ` and I'm ${age} years old` : '') + '.';
}

console.log(sayHello('John'));
console.log(sayHello('John', 30));
// End of Task 7.

// Task 8. Typing with Union Types
const myFunction = (arg: string | number): string => {
    return typeof arg === 'string' ? arg : `${arg} is a number`;
}

console.log(myFunction('10'));
console.log(myFunction(10));
console.log(myFunction('10.5'));
console.log(myFunction('abc'));
// End of Task 8.

// Task 9. Typing Objects with Additional Fields
type MyType = {
    id: number;
    name: string;
    [key: string]: any;
};

const myObject: MyType = {
    id: 1,
    name: 'John',
    age: 30,
};

console.log(myObject);
// End of Task 9.

// Task 10. Typing a Promise
const getStringPromise = (): Promise<string> => {
    return new Promise((resolve) => resolve('Hello'));
};

getStringPromise().then((value) => console.log(value));
// End of Task 10.
