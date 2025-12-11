// สร้าง Class
class User {
  // property
  name;
  password;
  // parameter constructor
  constructor(name, password) {
    this.name = name;
    this.password = password;
  }
}

// สร้าง object
const user1 = new User("Pongsakorn", 12345);
console.log(user1.password);
