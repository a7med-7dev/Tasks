function getTopStudent(students) {
  return students.map((student) => ({
    name: student.name,
    topNote: student.notes.length === 0 ? 0 : Math.max(...student.notes),
  }));
}
let students = [
  {
    name: "Mona",
    notes: [3, 5, 4],
  },
  {
    name: "Ahmed",
    notes: [1, 4, 6],
  },
  {
    name: "Ali",
    notes: [1, 2, 3],
  },
  {
    name: "Mohamed",
    notes: [],
  },
];
console.log(getTopStudent(students));



// this is for top student