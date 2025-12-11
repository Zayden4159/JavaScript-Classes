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
  showDetail() {
    console.log(`${this.#course}`);
  }
}
class Student extends User {
  #score;
  constructor(name, password, score) {
    super(name, password);
    this.#score = score;
  }
  showDetail() {
    console.log(`${this.#score}`);
  }
}

const user1 = new Teacher("Pongsakorn", 12345, "โปรแกรเมอร์");
const user2 = new Teacher("Pongsakorn", 12345, 100);
user1.showDetail();
user2.showDetail();
