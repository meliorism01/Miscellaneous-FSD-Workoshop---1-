import fs from "fs";
// File where data will be stored
const file = "students.json";

// ---------------- CREATE ----------------
function createStudent(student) {
    let students = [];

    if (fs.existsSync(file)) {
        students = JSON.parse(fs.readFileSync(file, "utf-8"));
    }

    students.push(student);

    fs.writeFileSync(file, JSON.stringify(students, null, 2));

    console.log("Student created successfully!");
}

// ---------------- READ ----------------
function getStudents() {
    if (!fs.existsSync(file)) {
        console.log("No students found.");
        return;
    }

    const students = JSON.parse(fs.readFileSync(file, "utf-8"));

    console.log("Students:");
    console.log(students);
}

// ---------------- UPDATE ----------------
function updateStudent(rollNo, updatedData) {
    if (!fs.existsSync(file)) {
        console.log("No students found.");
        return;
    }

    let students = JSON.parse(fs.readFileSync(file, "utf-8"));

    const index = students.findIndex(student => student.rollNo === rollNo);

    if (index === -1) {
        console.log("Student not found.");
        return;
    }

    students[index] = {
        ...students[index],
        ...updatedData
    };

    fs.writeFileSync(file, JSON.stringify(students, null, 2));

    console.log("Student updated successfully!");
}

// ---------------- DELETE ----------------
function deleteStudent(rollNo) {
    if (!fs.existsSync(file)) {
        console.log("No students found.");
        return;
    }

    let students = JSON.parse(fs.readFileSync(file, "utf-8"));

    const newStudents = students.filter(
        student => student.rollNo !== rollNo
    );

    if (students.length === newStudents.length) {
        console.log("Student not found.");
        return;
    }

    fs.writeFileSync(file, JSON.stringify(newStudents, null, 2));

    console.log("Student deleted successfully!");
}


// ================= TEST CRUD =================

// CREATE
createStudent({
    rollNo: 101,
    name: "Manik",
    marks: 85
});

createStudent({
    rollNo: 102,
    name: "Rahul",
    marks: 90
});


// READ
getStudents();


// UPDATE
updateStudent(101, {
    marks: 95
});


// READ AGAIN
getStudents();


// DELETE
deleteStudent(102);


// READ AGAIN
getStudents();