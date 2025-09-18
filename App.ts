function identity<T>(value: T): T{
    return value;
}
console.log(identity<string>("hello"));
console.log(identity<number>(100));


function getFirstElement<T>(arr: T[]): T | undefined{
    return arr[1];
}
console.log(getFirstElement<number>([10,20,30]));
console.log(getFirstElement<string>(["a", "b", "c"]));


// interface of generic
interface ApiResponse<T>{
data: T;
success: boolean;
}
const userResponse: ApiResponse<{name: string, age: number}> = {
data: {name: "amir", age: 26},
success: true,
};


//Generics = Reusable + Type-safe utilities.