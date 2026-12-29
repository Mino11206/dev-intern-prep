
// const greet = (name) =>
//     {return `xin chào ${name}`}

// console.log(greet("nguyễn phạm minh ngọc"))

// const user = {
//     name:"nguyễn phạm minh ngọc",
//     age: 22,
//     role: "intern"
// }
// const {name, role} = user;
// console.log(name, role);

// const scores = [[6,7],[7,5],[8,9]];
// const [[first,] ] = scores;
// console.log(first);

// const updateUser = {...user, role: "backend"};
// console.log(updateUser);

// const addScores = [...scores, [5,7]];
// const [,,,second] = addScores;
// console.log(addScores)
// console.log(second)



// const sumAll = (...nums) => nums.reduce((acc, n) => acc + n, 0);
import {add} from "./helper.js";
import {formatVND} from "./helper.js";    
import { calcCartTotal } from "./helper.js";


const user = { id: 1, name: "An", email: "an@example.com", password: "secret", age: 20 };
const cart = [
    { name: "Áo", price: 150000, qty: 2 },
    { name: "Quần", price: 300000, qty: 1 },
];


// Hàm createGreeting(user): Dùng destructuring + template literal trả về chuỗi: "Xin chào An (20 tuổi)"
const createGreeting = (user) => {
    return `Xin chào ${user.name} (${user.age}) tuổi`;
}
console.log(createGreeting(user));

// Hàm sanitizeUser(user): Dùng destructuring + rest (...) để loại bỏ trường password, 
// trả về object mới chỉ còn { id, name, email, age } 
// (giống cách Backend giấu mật khẩu trước khi trả JSON cho Frontend).
const santizeUser1 = (user) => {
    const { id, name, email, password, age } = user;
    return { id, name, email, age };
}
const santizeUser2 = (user) => {
    const {password, ...safeUser } = user;
    return safeUser;
}

console.log(santizeUser2(user));

const updateUserEmail = (user, newEmail) => {
    return { ...user, newEmail: newEmail };
}
console.log(updateUserEmail(user, "bn@example.com"));

const mergeTags = (defaultTags, customTags) => {
	return [...defaultTags, ...customTags]
}
console.log(mergeTags(["js", "node"], ["backend", "api"]));
console.log(calcCartTotal(cart));