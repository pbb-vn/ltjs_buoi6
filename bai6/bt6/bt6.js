let students = [{name:"An", score:8}, {name:"Bình", score:7}];

students.push({name:"Cường",score:9}, {name:"Dương",score:8}, {name:"Giang",score:8}, {name:"Hùng",score:6}, {name:"Kiên",score:7});
students.pop();

for (let thuocTinh of students){
  for (let a =0;a<students.length-1;a++) {
    if (students[a].score<students[a+1].score) {
      let luuTru=students[a];
      students[a]=students[a+1];
      students[a+1]=luuTru;
    };
  };
};
console.log(students);