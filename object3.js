const studentdetails = {
    id: 1,
    name: "Abi",
    marks: {
        math: 70,
        english: 85,
        // science is missing
        computer: 75
    }
};

const {marks: {math, english,}} = studentdetails;
console.log("Score in math:", math, "Score in english:", english);

let newsub = { computer: 75 };
let newsubject = {
    ...studentdetails,
    marks: { ...studentdetails.marks, ...newsub }
};
console.log("New subject added:", newsubject);

function calculateAverage(...marks){
    let total = marks.reduce((sum, mark) => sum + mark, 0);
    let average = total / marks.length;                    
    return average;
}
// Destructure all marks from newsubject
const { math: m, english: e, computer: c } = newsubject.marks;
// Calculate average
const avg = calculateAverage(m, e,  c);
console.log("Average marks:", avg);

console.log(`
------------------ Report Card ------------------
Student ID   : ${newsubject.id}
Student Name : ${newsubject.name}

Marks:
Math        : ${m}
English     : ${e}
Computer    : ${c}

Average Marks : ${avg}
-------------------------------------------------
                  Congratulations! Grade : A
-------------------------------------------------
`);

console.log("Science score : ", studentdetails.marks?.science, " missing");
