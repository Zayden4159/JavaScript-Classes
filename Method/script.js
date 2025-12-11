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
  // method
  showDetail() {
    console.log(`User: ${this.name} Pass: ${this.password}`);
  }
}

// สร้าง object

const user1 = new User("Pongsakorn", 12345);
user1.showDetail();
