// // console.log("==>> javascript is a running: ");


// //     const student = {
// //         name: "Hafiz M. Hussain Raza Lodhi",
// //         batch: 16,
// //         course: "web n developer",
// //         skill: ["html", "css", "javascript"]
// //     }

// //     student.birthYear = function (year) {
// //         var today = new Date();
// //          this.age = today.getFullYear() - year;
// //     }
// // student.birthYear(2004)

// // console.log(student);

// // const car = {
// //     brand: "Honda",
// //     model: "Civic",
// //     year: 2020,
// //     getInfo: function() {
// //         return `${this.brand} ${this.model}`;
// //     }
// // }

// // console.log(car.getInfo());


// // ❓ blue print

// // function Student(name, batch, campus, module) {
// //     this.name = name;
// //     this.batch = batch;
// //     this.campus = campus;
// //     this.module = module;
// // }

// // var std1 = new Student("Ahmad", 12, "Bahadurabad", "2nd")
// // var std2 = new Student("Hussain", 12, "Bahadurabad", "2nd")
// // var std3 = new Student("Talha", 12, "Bahadurabad", "2nd")









// // // Constructor function (blueprint) for creating Company objects
// // function Company(name, batch, work, great) {
// //     // Properties of the object
// //     this.name = name;     // company ya person ka name
// //     this.batch = batch;   // batch number
// //     this.work = work;     // work type
// //     this.great = great;   // extra info

// //     // Method of the object
// //     // Ye ek function hai jo har object ke andar age calculate karega
// //     this.calAge = function(birthYear){
// //         var date = new Date();              // current date nikalna
// //         this.age = date.getFullYear() - birthYear;  // age calculate karke object me store karna
// //     }
// // }

// // // Creating objects using the blueprint
// // let one = new Company("HUSSAIN", 12, "STUDY", "18");   // ek object
// // let two = new Company("HUSSAIN", 12, "STUDY", "18");   // doosra object
// // let three = new Company("HUSSAIN", 12, "STUDY", "18"); // teesra object

// // // Ab agar hum age calculate karna chahein:
// // one.calAge(2008);  // one object ke liye age calculate hogi
// // console.log(one);  // age property ab object me dikhayegi






// // // Constructor function (blueprint) for creating Company objects
// // function Company(name, batch, work, great) {
// //     // Properties of the object
// //     this.name = name;     // company ya person ka name
// //     this.batch = batch;   // batch number
// //     this.work = work;     // work type
// //     this.great = great;   // extra info
// // }

// // // Prototype method
// // // Prototype ka use methods ko sirf ek baar define karne ke liye hota hai
// // // Har object me repeat nahi hota, memory efficient hota hai
// // Company.prototype.calAge = function (birthyear) {
// //     var today = new Date();
// //     this.age = today.getFullYear() - birthyear;
// // }

// // // Creating objects using the blueprint
// // let one = new Company("HUSSAIN", 12, "STUDY", "18");   // ek object
// // let two = new Company("HUSSAIN", 12, "STUDY", "18");   // doosra object
// // let three = new Company("HUSSAIN", 12, "STUDY", "18"); // teesra object

// // // Age calculate karna prototype method se
// // one.calAge(2008);
// // console.log(one);
// var h1 = document.querySelector("#h1");
// console.log(h1);


// try {

//     const userName = prompt("what is your name??")

//     if (userName == "Hussain") {
//         console.log("all you right");

//     }
//     if (userName == "Hasan") {
//         throw "ye ek error hai"
//     }
// } catch (error) {
//     const newWindow = window.open()
//     newWindow.document.writeln(h1.textContent)
// }

// var a = "hasan"

// function foo() {
//     let c = "===>>> c";
//     console.log(a); // hasan
//     console.log(c); //===>>> c
//     // console.log(d); //undefined

//     function foo1() {
//         let d = "===>> d";
//         console.log(a); // hasan
//         console.log(c);  // ===>>> c
//         console.log(d); // ===>>> d

//     }
//     foo1()
// }
// foo();








