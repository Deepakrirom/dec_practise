function BankAccount(holderName, balance = 0){
    this.holderName = holderName;
    this.balance = balance;
    this.deposit =function(balance){
        this.balance = this.balance + balance
    }

    this.withdraw = function(balance){
        this.balance = this.balance - balance
    }
    BankAccount.prototype.deposit= function(balance){
        this.balance += balance
    }
     BankAccount.prototype.withdraw= function(balance){
        this.balance -= balance
    }

}

let deepakAccount = new BankAccount("Deepak", 500);
let bebeAccount = new BankAccount("Bebe", 50000);

deepakAccount.deposit(3000);
console.log(deepakAccount);
console.log(bebeAccount);


function User(name, email, password) {
  this.name = name;
  this.email = email;
  this.password = password;

  User.prototype.login = function (email, password) {
    if (this.email === email && this.password === password) {
      console.log(`Hi ${this.name} , login successfully!`);
    } else {
      console.log(`Invalid email or password`);
    }
  };

  User.prototype.logout = function () {
    console.log(`${this.name} is successfully logout`);
  };

  User.prototype.changePassword = function (oldPassword, newPassword) {
    if (this.password === oldPassword) {
      this.password = newPassword;
      console.log("Password change successfully");
    } else {
      console.log("Incorrect old password");
    }
  };

  User.prototype.getProfile = function () {
    console.log({
      name: this.name,
      email: this.email,
    });
  };
}

let user1 = new User("Deepak", "deepakirom171@gmail.com", "1234");

let user2 = new User("Bebe", "bebe@gmail.com", "1111")

console.log(user1);
console.log(user2);
