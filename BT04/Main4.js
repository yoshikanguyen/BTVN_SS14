// SS14_BT04_Nguyễn Bình Lam Nghi

let original = {
    name: "Bob",
    age: 30,
};

let copy = structuredClone(original);

copy.name = "Charlie";

console.log(original);
console.log(copy);