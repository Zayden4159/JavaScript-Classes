// ----------------------------------------- public -----------------------------------------

class User1 {
  #name;
  #password;

  constructor(name, password) {
    this.#name = name;
    this.#password = password;
  }
  showDetail() {
    console.log(`Class: User1 User: ${this.#name} Pass: ${this.#password}`);
  }
}

// const user1 = new User1("Pongsakorn", 12345);
// user1.showDetail();

// ----------------------------------------- Private -----------------------------------------
class User2 {
  #name;
  #password;

  constructor(name, password) {
    this.#name = name;
    this.#password = password;
    this.#showDetail();
  }
  #showDetail() {
    console.log(`Class: User2 User: ${this.#name} Pass: ${this.#password}`);
  }
}

// const user2 = new User2("Pongsakorn", 12345);

// -----------------------------------------  Getter Method , Setter Method -----------------------------------------

class User3 {
  #name;
  #password;

  constructor(name, password) {
    this.#name = name;
    this.#password = password;
  }
  setName(name) {
    this.#name = name;
  }
  getName() {
    return this.#name;
  }
  setPassword(password) {
    this.#password = password;
  }
  getPassword() {
    return this.#password;
  }
}

// const user3 = new User3();
// user3.setName("Pongsakorn");
// console.log(user3.getName());
// user3.setPassword(123123);
// console.log(user3.getPassword());

// -----------------------------------------  Accessors -----------------------------------------

class User4 {
  #name;
  #password;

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
}

const user4 = new User4();
user4.Name = "Pongsakorn";
console.log(user4.Name);
user4.Password = "0812312";
console.log(user4.Password);
