class User {
  #name;
  #password;
  static type = "โปรแกรมเมอร์";
  static datausers = [];

  constructor(name, password) {
    this.#name = name;
    this.#password = password;
  }
  // set Name(name) {
  //   this.#name = name;
  // }
  get Name() {
    return this.#name;
  }
  // set Password(password) {
  //   this.#password = password;
  // }
  get Password() {
    return this.#password;
  }
  static updateUsers(user) {
    this.datausers.push(user);
  }
  static showType(user) {
    console.log(`User: ${user.Name} Pass: ${user.Password}`);
  }
}

const user1 = new User("Test", 12345);
const user2 = new User("Test2", 12345);
User.updateUsers(user1);
User.updateUsers(user2);

for (let i = 0; i < User.datausers.length; i++) {
  console.log(User.datausers[i].Password);
}
