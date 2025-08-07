interface Student {
    name: string,
    age: number,
    email: string
};
let student: Student = {
    name: "Minh",
    age: 19,
    email: "dothaominh2401@gmail.com"
};
console.log(`Ten toi la ${student.name}, toi ${student.age} tuoi va email cua toi la: ${student.email}`);