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
  #course;
  constructor(name, password, course) {
    super(name, password);
    this.#course = course;
  }
}
class Student extends User {
  constructor(name, password) {
    super(name, password);
  }
}

const user1 = new Teacher("Pongsakorn", 12345, "โปรแกรเมอร์");
// user1.Name = "teacher";
// user1.Password = 12345;
console.log(user1.Name, user1.Password);
