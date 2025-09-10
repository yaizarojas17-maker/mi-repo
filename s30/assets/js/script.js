let person = {
    name: "Yaiza Rojas",
    age: 17,
    cellphone: "918273645",
    hobbies: ["dancing", "singing", "drawing"],
}
console.log(person);
console.log(person.name);
console.log(person.age);
console.log(person.cellphone)
console.log(person.hobbies[1]);
//actualizar edad
person.age = 18;
console.log(person.age);
//agregar atributo
person.birthDate = "2005-10-15";
console.log(person);//a todo el person
console.log(person.birthDate);//solo el atributo


let heroes = {
    "squadName": "Super hero squad",
    "homeTown": "Metro City",
    "formed": 2016,
    "secretBase": "Super tower",
    "active": true,
    "members": [
      {
        "name": "Molecule Man",
        "age": 29,
        "secretIdentity": "Dan Jukes",
        "powers": [
          "Radiation resistance",
          "Turning tiny",
          "Radiation blast"
        ]
      },
      {
        "name": "Madame Uppercut",
        "age": 39,
        "secretIdentity": "Jane Wilson",
        "powers": [
          "Million tonne punch",
          "Damage resistance",
          "Superhuman reflexes"
        ]
      },
      {
        "name": "Eternal Flame",
        "age": 1000000,
        "secretIdentity": "Unknown",
        "powers": [
          "Immortality",
          "Heat Immunity",
          "Inferno",
          "Teleportation",
          "Interdimensional travel"
        ]
      }
    ]
  }
  

"Damage resistance"
"Eternal Flame"
"Inferno",
console.log(heroes.members[1].powers[1]);
console.log(heroes.members[2].name);
console.log(heroes.members[2].powers[2]);