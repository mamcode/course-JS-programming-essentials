var globalVar = "I'm a global variable";
var globalLet = "I'm also global, but scoped with let";
const globalConst = "I'm a global constant";


{
    var blockVar = "I'm a block-scoped var";
    let blockLet = "I'm a block-scoped let";
    const blockConst = "I'm a block-scoped const";
}

// Global scope
console.log(globalVar);
console.log(globalLet);
console.log(globalConst);

// Block scope
// console.log(blockVar);
// console.log(blockLet); Throws ReferenceError

function show(){
    var functionVar = "I'm a block-scoped var";
    var functionLet = "I'm a block-scoped let";
    const funcionConst = "I'm a block-scoped const";
}
show();

// console.log(functionVar); // Throws ReferenceError
// console.log(functionLet); // Throws ReferenceError
// console.log(functionConst); // Throws ReferenceError
