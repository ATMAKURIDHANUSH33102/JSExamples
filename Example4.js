let today=new Date()
console.log("Date:",today)

let students=["Deepak","Anjali","Rahul"];
students.push("Sita");
console.log(students)
students.unshift("Amit")
console.log(students)
students.splice(2,1,"Raj")
console.log(students)
students.pop("Deepak")

console.log("While loop")
let rn=101;
while(rn<=103){
    console.log("Roll No:",rn);
    rn++;
}

console.log("Do...While loop");
let f=1;
do{
    console.log("Hostel Floor:",floor);
    f++;
}
while(f<=3);

console.log("Round 4.7:",Math.round(4.7));
console.log("Round 4.7:",Math.round(4.3));


let Variable=new Map();
Variable.set("101",{name:"Deepak",dept:"CSE"});
Variable.set("102",{name:"Anjali",dept:"ECE"});
Variable.set("103",{name:"Rahul",dept:"MECH"});
console.log("Student 101:",Variable.get("101"));
console.log()