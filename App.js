function identity(value) {
    return value;
}
console.log(identity("hello"));
console.log(identity(100));
function getFirstElement(arr) {
    return arr[1];
}
console.log(getFirstElement([10, 20, 30]));
console.log(getFirstElement(["a", "b", "c"]));
var userResponse = {
    data: { name: "amir", age: 26 },
    success: true,
};
//Generics = Reusable + Type-safe utilities.
