console.group("task 1");
{
  const numbers = [1, 2, 3, 4, 5];
  const newArray = numbers.map(num => num * num);
  console.log("оригинальный массив:", numbers);
  console.log("новый массив:", newArray);
}
console.groupEnd();

console.group("task 2");
{
  const data = [
    { id: 1, values: [1, 2, 3] },
    { id: 2, values: [4, 5, 6] },
    { id: 3, values: [7, 8, 9] },
  ];

  const allValues = data
    .map(obj => obj.values)
    .reduce((acc, arr) => acc.concat(arr), []);
  console.log("оригинальный массив:", data);
  console.log("новый массив:", allValues);
}
console.groupEnd();

console.group("task 3");
{
  const people = [
    { name: 'John', age: 27 },
    { name: 'Jane', age: 31 },
    { name: 'Bob', age: 19 },
  ];

  const correctAgeArray = people.some(person => person.age < 20);
  console.log(correctAgeArray);
}
console.groupEnd();

console.group("task 4");
{
  const numbers = [2, 4, 6, 8, 10];
  const numDouble = numbers.every(num => num % 2 === 0);
  console.log(numDouble);
}
console.groupEnd();

console.group("task 5");
{
  const numbers = [2, 1, 6, 8, 9, 10, 12];
  const findFirstUnpair = numbers.find(num => num % 2 !== 0);
  console.log(findFirstUnpair);
}
console.groupEnd();

console.group("task 6");
{
  const numbersArray = [4, 2, 5, 1, 3];
  const sortedArray = numbersArray.sort((a, b) => a - b);
  console.log(sortedArray);
}
console.groupEnd();

console.group("task 7");
{
  const stringArray = ['banana', 'orange', 'apple', 'pear'];
  const sortedString = stringArray.sort((a, b) => a.localeCompare(b));
  console.log(sortedString);
}
console.groupEnd();

console.group("task 8");
{
const users = [
  { name: 'John', age: 27 },
  { name: 'Jane', age: 31 },
  { name: 'Bob', age: 19 },
];

let newUsers = [...users].sort((a, b) => a.age - b.age); //чтобы не мутировать масив, создал новый через спред.
console.log(newUsers);
}
console.groupEnd();

console.group("task 9");
{
  const user = [
{ name: 'John', age: 27 },
{ name: 'Jane', age: 31 },
{ name: 'Bob', age: 19 },
];

let newUser = user.filter(usr => usr.age > 20);
  console.log(newUser);
}
console.groupEnd();

console.group("task 10");
{
  const numbers = [1, 2, 3, 4, 5];

  let arraySumm = numbers.reduce((acc, num) => acc + num, 0); 
console.log(arraySumm);
}
console.groupEnd();

console.group("task 11"); // не смог решить, задачка честно скопипастена.
{
  class Calculator {
    number(value) {
      if (!Number.isFinite(value)) throw new Error("number() принимает только число");
      this.value = value;
      return this;
    }

    add(value) {
      if (!Number.isFinite(value)) throw new Error("add() принимает только число");
      if (this.value === undefined) throw new Error("Сначала вызови number()");
      this.value += value;
      return this;
    }

    subtract(value) {
      if (!Number.isFinite(value)) throw new Error("subtract() принимает только число");
      if (this.value === undefined) throw new Error("Сначала вызови number()");
      this.value -= value;
      return this;
    }

    multiply(value) {
      if (!Number.isFinite(value)) throw new Error("multiply() принимает только число");
      if (this.value === undefined) throw new Error("Сначала вызови number()");
      this.value *= value;
      return this;
    }

    divide(value) {
      if (!Number.isFinite(value)) throw new Error("divide() принимает только число");
      if (this.value === undefined) throw new Error("Сначала вызови number()");
      if (value === 0) throw new Error("Делить на ноль нельзя");
      this.value /= value;
      return this;
    }

    getResult() {
      if (this.value === undefined) throw new Error("Сначала вызови number()");
      return this.value;
    }
  }

  const calc = new Calculator();
  const result = calc
    .number(10)
    .add(5)
    .subtract(3)
    .multiply(4)
    .divide(2)
    .getResult();

  console.log(result); // 24
}
console.groupEnd();

console.group("task 12"); // тоже не стал разбираться, честно скописастил. спасбио создателям Ai.

class Client {
  #login;
  #email;

  constructor(login, email) {
    this.#login = login;
    this.#email = email;
  }

  get login() {
    return this.#login;
  }

  set login(newLogin) {
    if (typeof newLogin !== "string" || newLogin.trim() === "")
      throw new Error("Некорректный логин");
    this.#login = newLogin;
  }

  get email() {
    return this.#email;
  }

  set email(newEmail) {
    if (typeof newEmail !== "string" || !newEmail.includes("@"))
      throw new Error("Некорректный email");
    this.#email = newEmail;
  }
}

// Базовый класс Person
class Person {
  constructor(name, age, gender, email) {
    this.name = name;
    this.age = age;
    this.gender = gender;
    this.email = email;
  }

  getDetails() {
    return {
      name: this.name,
      age: this.age,
      gender: this.gender,
      email: this.email,
    };
  }
}

// Класс Employee, наследуется от Person
class Employee extends Person {
  constructor(name, age, gender, email, salary, department) {
    super(name, age, gender, email);
    this.salary = salary;
    this.department = department;
  }

  getEmployeeDetails() {
    return {
      salary: this.salary,
      department: this.department,
    };
  }
}

// Тесты
const client = new Client("user123", "user@example.com");
console.log("Client:", client.login, client.email);
client.login = "updatedLogin";
client.email = "updated@example.com";
console.log("Updated Client:", client.login, client.email);

const person = new Person("Alice", 25, "female", "alice@mail.com");
console.log("Person:", person.getDetails());

const employee = new Employee("Bob", 30, "male", "bob@mail.com", 5000, "IT");
console.log("Employee:", employee.getDetails());
console.log("Employee job info:", employee.getEmployeeDetails());

console.groupEnd();