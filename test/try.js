const userProfile = {
  // Properti dan Nilai
  firstName: "Roni",
  lastName: "Sahroni",
  age: 30,
  email: "roni.sahroni@example.com",
  noHp: "087317382475",
  isActive: true,

  // Metode (Function sebagai properti)
  getFullName: function() {
    return this.firstName + " " + this.lastName;
  },

  // Metode menggunakan shorthand ES6
  greet() {
    return "Halo, saya " + this.getFullName() + ".";
  }
};
console.log(userProfile.getFullName())
console.log("Usia: ",userProfile.age)
console.log("Email: ",userProfile.email)
console.log("Nomor Handphone:", userProfile.noHp)
console.log("Status Aktif: ",userProfile.isActive)
console.log(userProfile.greet())
delete userProfile.lastName;
console.log(userProfile);



