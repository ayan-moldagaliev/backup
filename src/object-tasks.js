// Task 1. Deep update of an object by path

const obj1 = {
    user: {
        profile: {
            name: 'Alice',
            age: 30,
        },
    },
};
const path = ['user', 'profile', 'age'];
const value = 31;
let index = 0;
const changeAge = (obj, value, index) => {
    const key = path[index];

    const item = obj[key];

    if (key === path[path.length - 1]) {
        obj[key] = value;
        return;
    }

    if (typeof item === 'object' && item !== null) {
        index++;
        changeAge(item, value, index);
    }
}

changeAge(obj1, value, index);
console.log('task 1', obj1.user.profile.age);
// End of Task 1.

// Task 2. Deep object comparison
const deepEqual = (obj1, obj2) => {
    if (obj1 === obj2) return true;
    if (typeof obj1 !== 'object' || obj1 === null ||
        typeof obj2 !== 'object' || obj2 === null) return false;

    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);

    if (keys1.length !== keys2.length) return false;

    for (const key of keys1) {
        if (!keys2.includes(key)) return false;

        if (!deepEqual(obj1[key], obj2[key])) return false;
    }

    return true;
};


const first = deepEqual({ a: 1, b: { x: 2 } }, { a: 1, b: { x: 2 } }) // true
const second = deepEqual({ a: 1 }, { a: 1, b: undefined }) // false

console.log('task 2', first, second);
// End of Task 2.

// Task 3. Deep cloning of an object
const data1 = {
    user: { name: 'Alice' },
    settings: { theme: 'dark' },
};

const deepClone = (obj) => {
    const result = {};
    for (const key in obj) {
        if (typeof obj[key] === 'object' && obj[key] !== null) {
            result[key] = deepClone(obj[key]);
        } else if (Array.isArray(obj[key])) {
            result[key] = obj[key].map(item => deepClone(item));
        } else {
            result[key] = obj[key];
        }
    }
    return result;
}

const copy = deepClone(data1);
copy.settings.theme = 'light';
console.log('task 3', copy);
// End of Task 3.

// Task 4. Proxy for logging property access
const user1 = { name: 'Alice', age: 30 };
const createLoggedProxy = (target) => {
    const handler = {
        get(target, prop, receiver) {
            console.log(`Get ${prop}`);
            return Reflect.get(target, prop, receiver);
        },
        set(target, prop, value, receiver) {
            console.log(`Set ${prop} = ${value}`);
            return Reflect.set(target, prop, value, receiver);
        }
    }

    return new Proxy(target, handler);
}
const proxiedUser = createLoggedProxy(user1);

console.log('task 4:');
proxiedUser.name; // => Лог: get name
proxiedUser.age = 31; // => Лог: set age = 31

// End of Task 4.

// Task 5. Flattening a nested object
const obj2 = {
    a: 1,
    b: {
        c: 2,
        d: {
            e: 3,
        },
    },
};

const flatten = (obj, prefix = '') => {
    const result = {};
    for (const key in obj) {
        const value = obj[key];
        if (typeof value === 'object' && value !== null) {
            Object.assign(result, flatten(value, prefix + key + '.'));
        } else {
            result[prefix + key] = value;
        }
    }

    return result;
}

const flattenObj = flatten(obj2);
console.log('task 5 ', flattenObj);
// End of Task 5.

// Task 6. Converting a flat object into a nested one
const flat1 = {
    'a': 1,
    'b.c': 2,
    'b.d.e': 3,
};

const unflatten = (obj) => {
    const result = {};



    for (const key in obj) {
        const keys = key.split('.');
        let current = result;

        for (let i = 0; i < keys.length; i++) {
            const part = keys[i];
            if (i === keys.length - 1) {
                current[part] = obj[key];
            } else {
                if (!(part in current)) {
                    current[part] = {};
                }
                current = current[part];
            }
        }
    }

    return result;
};


console.log('task 6', unflatten(flat1));
// End of Task 6.

// Task 7. Removing properties by condition at any depth
const obj3 = {
    a: 1,
    b: null,
    c: {
        d: undefined,
        e: 2,
        f: {
            g: null,
            h: 3,
        },
    },
};

const removeNulls = (obj) => {
    const result = {};

    for (const key in obj) {
        if (typeof obj[key] === 'object' && obj[key] !== null) {
            result[key] = removeNulls(obj[key]);
        } else {
            if (obj[key] !== null && obj[key] !== undefined) {
                result[key] = obj[key];
            }
        }
    }

    return result;
}

console.log('task 7', removeNulls(obj3));
// End of Task 7.

// Task 8. Grouping by multiple fields
const data2 = [
    { id: 1, type: 'A', status: 'active' },
    { id: 2, type: 'A', status: 'inactive' },
    { id: 3, type: 'B', status: 'active' },
];

const groupBy = (arr, fields) => {
    const result = {};

    for (const item of arr) {

        const key = fields.map(f => item[f]).join('_');
        if (!result[key]) {
            result[key] = [];
        }
        result[key].push(item);
    }

    return result;
}

const grouped = groupBy(data2, ['type', 'status']);
console.log('task 8', grouped);
// End of Task 8.

// Task 9. Merging by key with aggregation
const arr = [
    { id: 1, value: 10 },
    { id: 2, value: 5 },
    { id: 1, value: 15 },
];

const mergeByKey = (arr, key) => {
    const result = [];

    for (let i = 0; i < arr.length; i++) {
        const item = arr[i];

        const index = result.findIndex(el => el[key] === item[key]);
        if (index !== -1) {
            result[index].value += item.value;
        } else {
            result.push({...item});
        }

    }
    return result;
}

const merged = mergeByKey(arr, 'id');
console.log('task 9', merged);
// End of Task 9.

// Task 10. Tracking changes via Proxy
const user2 = { name: 'Alice', age: 30 };
const changes = [];

const createTrackedProxy = (target, changes) => {
    const handler = {
        get(target, prop, receiver) {
            return Reflect.get(target, prop, receiver);
        },
        set(target, prop, value, receiver) {
            const existingChange = changes.find(
                (change) => change.type === 'set' && change.prop === prop
            );

            if (existingChange) {
                existingChange.value = value;
            } else {
                changes.push({ type: 'set', prop, value });
            }
            return Reflect.set(target, prop, value, receiver);
        }
    }

    return new Proxy(target, handler);
}
const trackedUser = createTrackedProxy(user2, changes);

trackedUser.name = 'Bob';
trackedUser.age = 31;
trackedUser.name = 'Alex';
console.log('task 10', changes);


// End of Task 10.

// Task 11. Implementation of Object.assign
const a = { x: 1 };
const b = { y: 2 };
const c = { z: 3 };

const assign = (target, ...sources) => {
    for (const source of sources) {
        for (const key in source) {
            target[key] = source[key];
        }
    }
    return target;
}

const assignedObj = assign(a, b, c);
console.log('task 11', assignedObj);
// End of Task 11.

// Task 12. Getting value by string path
const obj4 = { a: { b: { c: 42 } } };

const get = (obj, path) => {
    const keys = path.split('.');
    for (const key of keys) {
        if (obj[key] === undefined) {
            return undefined;
        }
        obj = obj[key];
    }
    return obj;
}

console.log('task 12', get(obj4, 'a.b.c'));
// End of Task 12.

// Task 13. Sum of all numbers in an object
const data3 = {
    a: 1,
    b: { c: 2, d: 3 },
    e: [4, { f: 5 }],
};

const sum = (obj) => {
    let result = 0;
    for (const key in obj) {
        const value = obj[key];
        if (typeof value === 'number') {
            result += value;
        } else if (typeof value === 'object' && value !== null) {
            result += sum(value);
        } else if (Array.isArray(value)) {
            result += sum(value);
        }
    }

    return result;
}

console.log('task 13', sum(data3));
// End of Task 13.

// Task 14. Object validation by schema
const schema = {
    name: 'string',
    age: 'number',
};
const obj = {
    name: 'Alice',
    age: 30,
};

const validate = (obj, schema) => {
    for (const key in schema) {
        const type = schema[key];
        const value = obj[key];
        if (typeof value !== type) {
            return false;
        }
    }
    return true;
}

console.log('task 14', validate(obj, schema));
// End of Task 14.

// Task 15. Object transformation with aliases
const data4 = {
    fname: 'Alice',
    lname: 'Smith',
    dob: '1990-01-01',
};
const aliases = {
    fname: 'firstName',
    lname: 'lastName',
    dob: 'dateOfBirth',
};

const transform = (obj, aliases) => {
    const result = {};
    for (const key in obj) {
        const value = obj[key];
        const alias = aliases[key];
        if (alias) {
            result[alias] = value;
        } else {
            result[key] = value;
        }
    }

    return result;
}

console.log('task 15', transform(data4, aliases));
// End of Task 15.

// Task 16. Building a tree from a flat list
const flat2 = [
    { id: 1, parent: null },
    { id: 2, parent: 1 },
    { id: 3, parent: 1 },
    { id: 4, parent: 2 },
];

const buildTree = (arr) => {
    const lookup = {};
    const rootNodes = [];

    for (const item of arr) {
        lookup[item.id] = { ...item, children: [] };
    }

    for (const item of arr) {
        const treeItem = lookup[item.id];
        if (item.parent !== null && item.parent !== undefined) {
            const parentItem = lookup[item.parent];
            if (parentItem) {
                parentItem.children.push(treeItem);
            }
        } else {
            rootNodes.push(treeItem);
        }
    }

    return rootNodes;
};


const tree = buildTree(flat2);
console.log('task 16', tree);
// End of Task 16.

// Task 17. Implementation of Object.fromEntries including nested objects
const entries = [
    ['name', 'Alice'],
    ['age', 30],
    ['address', [
        ['city', 'Paris'],
        ['zip', '75000'],
        ['country', 'France'],
    ]],
    ['preferences', [
        ['theme', 'dark'],
        ['language', 'fr']
    ]]
];

const fromEntries = (entries) => {
    const result = {};
    for (const [key, value] of entries) {
        if (Array.isArray(value) && value.every(item => Array.isArray(item) && item.length === 2)) {
            result[key] = fromEntries(value);
        } else {
            result[key] = value;
        }
    }
    return result;
}

console.log('task 17', fromEntries(entries));
// End of Task 17.

// Task 18. Comparing object structures
const alice = { user: { name: 'Alice', age: 30 } };
const bob = { user: { name: 'Bob', age: 25 } };
const charlie = { user: { name: 'Charlie' } };

const isEqual = (a, b) => {
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) {
        return false;
    }
    for (const key of keysA) {
        if (!(key in b)) {
            return false;
        }
        if (typeof a[key] === 'object' && a[key] !== null) {
            if (typeof b[key] !== 'object' || b[key] === null || !isEqual(a[key], b[key])) {
                return false;
            }
        } else if (typeof a[key] !== typeof b[key]) {
            return false;
        }

    }
    return true;
}

console.log('task 18:');
console.log(isEqual(alice, bob));
console.log(isEqual(alice, charlie));
console.log(isEqual(bob, charlie));
// End of Task 18.

// Task 19. Generating an object from a factory
const spec = {
    name: () => 'John',
    age: () => Math.floor(Math.random() * 100),
};

const generateFromSpec = (spec) => {
    const result = {};
    for (const key in spec) {
        result[key] = spec[key]();
    }
    return result;
}

const generetedObj = generateFromSpec(spec);
console.log('task 19', generetedObj);
// End of Task 19.

// Task 20. Renaming and transforming keys according to a rule
const obj5 = {
    firstName: 'Alice',
    lastName: 'Doe',
};

const transformKeys = (obj, rule) => {
    const result = {};
    for (const key in obj) {
        const value = obj[key];

        let newKey = key;

        if (rule === 'upper') {
            newKey = newKey.toUpperCase()
        }

        if (rule === 'lower') {
            newKey = newKey.toLowerCase()
        }

        if (rule === 'capitalize') {
            newKey = newKey.charAt(0).toUpperCase() + newKey.slice(1)
        }

        result[newKey] = value;
    }
    return result;
}

const transformedObj = transformKeys(obj5, 'upper');
console.log('task 20', transformedObj);
// End of Task 20.
