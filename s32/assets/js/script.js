class Person {
  #cellphone; //declarar encapsulamiento
  constructor(firstName, lastName, age, height, weight, hobbies) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.height = height;
    this.weight = weight;
    this.hobbies = hobbies;
    this.#cellphone = "123-456-7890";
  }
  sayHello() {
    console.log("Hola, desde el método decirHola");
  }
  introduce() {
    console.log(
      `Hola, me llamo ${this.firstName} ${this.lastName}, tengo ${
        this.age
      } años, mido ${this.height} metros, peso ${
        this.weight
      } kg y mis hobbies son: ${this.hobbies.join(", ")}.`
    );
  }
  showCellphone() {
    return this.#cellphone;
  }
}
class Chef extends Person {
  constructor(
    firstName,
    lastName,
    age,
    height,
    weight,
    hobbies,
    restaurant,
    favoriteFood
  ) {
    super(firstName, lastName, age, height, weight, hobbies);
    this.restaurant = restaurant;
    this.favoriteFood = favoriteFood;
  }
  //
  cook() {
    console.log(
      `El chef ${this.firstName} está cocinando ${this.favoriteFood} en ${this.restaurant}.`
    );
  }
}
let person1 = new Person("Juan", "Pérez", 30, 1.75, 70, [
  "leer",
  "correr",
  "programar",
]);

let chef1 = new Chef(
  "Gordon",
  "Ramsay",
  54,
  1.9,
  95,
  ["cocinar", "viajar"],
  "987-654-3210",
  "Hell's Kitchen",
  "Beef Wellington"
);

console.log(person1);
console.log(person1.firstName);
console.log(person1.hobbies[1]);
person1.sayHello();
person1.introduce();
console.log(person1.showCellphone());

console.log(chef1);
console.log(chef1.firstName);
console.log(chef1.favoriteFood);
chef1.cook();
chef1.introduce();
