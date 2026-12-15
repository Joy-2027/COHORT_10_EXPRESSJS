let students = [
    {name: "Ada" , score: 85, depratment: "computer science" },
    {name: "John", score: 45, department: "software engineering" },
    {name: "Joy", score: 72, department: "chemistry" },
    {name: "Emeka", score: 50, department: "physics" },
    {name: "Ngozi", score: 38, department: "biology" }
]

function calculateAverage(list) {
    let total = 0;
    for(let i = 0; i < list.length;
        i++) {
            total += list[i].score;
        }
        return total / list.length
}

function displayStudent(student) {
    let status;
    if(student.score >= 50) {
        status = "passed";
    } else {
        status = "failed"
    }
    console.log(
        `Name: ${student.name};  score: ${student.score}; department: ${student.department};
        status: ${status}` 
    )
}

students.push({
    name: "Frank", score: 90, department: "mathematics" 
});

let passedStudents =
students.filter(s => s.score >= 50);

let failedStudents =  
students.filter(s => s.score < 50);

let studentNames = students.map(s => s.name)

console.log("===== ALL STUDENTS AND THEIR SCORES =====");
for (let i = 0; i < students.length;
    i++) {
        displayStudent(students[i]);
    }
    console.log("\n===== STUDENTS WHO PASSED =====");
    passedStudents.forEach(s => console.log(`${s.name} - ${s.score}`));

console.log("\===== STUDENTS WHO FAILED =====");
failedStudents.forEach(s => console.log(`${s.name} - ${s.score}`));

console.log("\n===== CLASS AVERAGE =====");
console.log(calculateAverage(students).toFixed(2));

console.log("\n===== STUDENT NAMES =====");
console.log(studentNames);



