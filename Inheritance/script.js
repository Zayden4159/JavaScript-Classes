class User {
  #name;
  #password;
  static datausers = [];

  constructor(name, password) {
    this.#name = name;
    this.#password = password;
  }
  set Name(name) {
    this.#name = name;
  }
  get Name() {
    return this.#name;
  }
  set Password(password) {
    this.#password = password;
  }
  get Password() {
    return this.#password;
  }
  static addUsers(user) {
    this.datausers.push(user);
  }
}

class Teacher extends User {
  constructor() {
    console.log("asd");
  }
}
class Student extends User {
  constructor() {
    console.log("Student");
  }
}

const user1 = new Teacher();
// user1.Name = "teacher";
// user1.Password = 12345;
// console.log(user1.Name);
