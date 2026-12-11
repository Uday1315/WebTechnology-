let movies = ["genius", "super30", "3idiots", ["Gadhavacha lagn", "kakan"], "krish"]

// destructuring the array 
let [m1, m2, m3, m4] = movies
console.log(m2);
console.log(m4); // undefined 

// destructuring the nested array  
let [f1 , f2, f3, [film1 , film2], f4] = movies
console.log(f1); 
console.log(film1); 

// skipping values in array 
let [p1, p2, p3, p4] = movies
console.log(p4, p3);


// destructuring of object 

let movie = {
    mname : "Saiyaara",
    actress : "aneet", 
    actor : "ahan",
    date : 2025,
}
let movie2 = {
    mname : "Tarzan",
    actress : "ayesha", 
    actor : "ajay",
    date : 2000,
}

// direct object destructuring 
const {mname , actress, actor , date} = movie
console.log(mname, actress);

// assigning another variable to existing key (Renaming keys)
const {mname : filmName , actress : heroine} = movie2
console.log(heroine , filmName);

// destructuring of strings 
let film = "jailer"
let [a,b,c,d] = film
console.log(a,b);

// storing default values 
let nums = [10, 20, 30] 
let [first, second ,third, fourth = 40] = nums
console.log(fourth);

// swapping variables 
let x = "Payal"
let y = "shraddha"
console.log(x);
[x, y] = [y, x]
console.log(x);

// Rest operator is denored by 3 dots (...)
let boys = ["pranav", "prathmesh", "darshan", "pratik", "aditya", "amol"]

console.log(boys);
const [b1,b2,b3,...restBoys] = boys
console.log(b2);
console.log(restBoys);