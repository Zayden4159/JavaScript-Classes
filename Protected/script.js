class User {
  _name;
  #password;
  static datausers = [];

  constructor(name, password) {
    this._name = name;
    this.#password = password;
  }
  set Name(name) {
    this._name = name;
  }
  get Name() {
    return this._name;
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
    console.log(`Name: ${this._name} Course: ${this.#course}`);
  }
}
class Student extends User {
  #score;
  constructor(name, password, score) {
    super(name, password);
    this.#score = score;
  }
  showDetail() {
    console.log(`Name: ${this._name} Score: ${this.#score}`);
  }
}

const user1 = new Teacher("xxx", 12345, "โปรแกรเมอร์");
const user2 = new Teacher("iii", 12345, "โปรแกรเมอร์");
const user3 = new Teacher("aaa", 12345, 100);
const user4 = new Teacher("ooo", 12345, 50);

user1.showDetail();
user2.showDetail();
