function User(name, email, password) {
  this.id = Date.now() + Math.random();
  this.name = name;
  this.email = email;
  this.password = password;
  this.isDeleted = false;
  this.createdAt = new Date();
}
// gatProfile

User.prototype.getProfile = function () {
  if (this.isDeleted) {
    return "Account is deleted";
  }
  return {
    id: this.id,
    name: this.name,
    email: this.email,
    createdAt: this.createdAt,
  };
};

//change Password
User.prototype.changePassword = function (oldPassword, newPassword) {
  if (this.isDeleted) {
    return "Account is Deleted";
  }
  if (this.password !== oldPassword) {
    return "Incorrect Passord";
  }
  if (!newPassword || newPassword < 6) {
    return "Passord must contain at least 6 Character";
  }
  this.password = newPassword;
  return "Password change successfully";
};

//Delete Account

User.prototype.deletAccount = function (password) {
  if (this.isDeleted) {
    return "Account already deleted!";
  }
  if (this.password !== password) {
    return "Incorrect Password";
  }

  this.deleted = true;
  return "Account deleted successfully!";
};

function AccountSystem() {
  this.users = [];
  this.currentUser = null;
}

//register account

AccountSystem.prototype.register = function (name, email, password) {
  if (!name || !email || !password) {
    return "All fields are required!";
  }

  const existingUser = this.finduser(email);

  if (existingUser) {
    return "Email already registered";
  }
  if (password.length < 6) {
    return "Password must contain at least 6 characters";
  }

  const newUser = new User(name, email, password);
  this.users.push(newUser);
};

//Find User

AccountSystem.prototype.finduser = function (email) {
  return this.users.find(function (user) {
    return user.email === email.toLowerCase();
  });
};

//login

AccountSystem.prototype.login = function (email, password) {
  const user = this.finduser(email);
  if (!user) {
    return "User not found";
  }

  if (user.isDeleted) {
    return "Account has been deleted";
  }
  if (user.password !== password) {
    return "Invalid Password";
  }

  this.currentUser = user;
  return `welcome ${user.name}`;
};


//logout

AccountSystem.prototype.logout = function(){
    if(!this.currentUser){
        return " No user is logged in";
    }
    const name = this.currentUser.name;
    this.currentUser = null;

    return `${name} successfully logged out`
}
/// Update profile

AccountSystem.prototype.updateProfile = function(newName, newEmail){
    if(!this.currentUser){
        return "Please login first"
    }
    if(!newName || !newEmail){
        return "Name and email are required";
    }
    const existingUser = this.finduser(newEmail);
    if(
        existingUser &&
        existingUser !== this.currentUser
    ){
        return "Email already used by another account";
    }

    this.currentUser.name =newName;
    this.currentUser.email = newEmail.toLowerCase();

    return "Profile upadated is successfully"
}

//change password through account AccountSystem

AccountSystem.prototype.changePassword = function(
    oldPassword,
    newPassword
){
    if(!this.currentUser){
        return "Please login first"
    }
    return this.currentUser.changePassword(
        oldPassword,
        newPassword
    )
}

//Delete account through AccountSystem

AccountSystem.prototype.deleteAccount = function(password){
    if(!this.currentUser){
        return 'Please login first'
    }
    const result = this.currentUser.deletAccount(password);

    if(result === "Account deleted successfully"){
        this.currentUser = null;
    }
    return result;
}

// Run the object

const app = new AccountSystem();

console.log(app.register(
    "Deepak",
    "deepak@gmail.com",
    "123456"
));

console.log(app.register(
    "Bebe",
    "bebe@gmail.com",
    "111111"
))