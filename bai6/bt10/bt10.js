let users = [{name:"An", age:25}, {name:"Bình",age:30}, {name:"Cường",age:28}];

let doiTuong = users.find(ten => ten.name === "Bình");
let chiSo = users.findIndex(tuoi => tuoi.age === 28);

console.log("dối tượng: ",doiTuong); 
console.log("chỉ số: ",chiSo);