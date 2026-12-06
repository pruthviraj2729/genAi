// // interfase:- 
// const a = 50;

// // anotation
// const b:number = 50

// // any
// // const c

// // array
// let itemsA: [9, 0, 8 , 4]

// let itemsB: Array<number | String> =  [1, "two"]

// // read only
// let p: readonly string[] = ["a", "b"]

// // empty array 
// let m = []
// let embedding: number[]

// // tuples
// // use for only 2-3 varibales if have more than 3 use obejct
// // let location: [number, number] = [1, 1];
// // let user: [string, number] = ["hi", 1];


// // object
// // let user : {
// //     name?: string,
// //     age?: number
// // }

// // user = {
// //     name: "pavan",
// //     age: 21
// // }

// // if(user.name) 
// //     console.log(user.name.toUpperCase())

// // type aliases
// // declare once use multiple times
// type User = {
//     readonly _id: string,
//     name: string,
//     age: number
// }

// let user : User

// user = {
//     _id: "000",
//     name: "pavan",
//     age: 21
// }

// type Product = {
//     readonly _id : string,
//     name: string
// }

// let product : Product

// product = {
//     _id: "000",
//     name: "pavan"
// }


// functions
// type Sum = (a: number, b:number) => number

// const sum: Sum = (a,b) => {return a+b}

// console.log(sum(27, 29))

// sum(27, "hi")

// function sum(a: number, b:number): number{
//     return a+b;
// }

// type User = {
//     name: string
// }

// // use void when function does not return
// function greet(user: User) : void{
//     console.log(user.name)
// }

// // use never when functions that never finish executing normally,
// function meet(user: User): never{
//     throw new Error(`hi error ${user.name}`)
// }


// // optional parameter
// function greetUser(name: string, age?: number){
//     console.log(`hello ${name}`)
//     // prove that age is not present bcoz it is optional
//     if(age !== undefined){
//         if(age>18){
//             console.log("18")
//         } else {
//             console.log("not 18")
//         }
//     }
// }

// greetUser("Pavan")

// // function with default parameter
// function meetUser(name:string, age=21){
//     console.log(`hi ${name} your age is ${age}`)

// }
// // age will be 21 if we not pass here
// meetUser("Disha")



// // function rest parameters
// function sumAll(...numbers: number[]): number{
//     return numbers.reduce((acc, curr) => acc+curr, 0)
// }

// console.log(sumAll(27, 29));




// // UNION types means means a variable can hold more than one possible type of value.
// type Passcode = string | number

// function logPasscode(passcode:Passcode){
//     if(typeof passcode == "string"){
//         console.log(passcode.toUpperCase())
//     } else {
//         console.log(passcode)
//     }
// }

// logPasscode("Pruthviraj")

// // union of literal types
// type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | 23
// let meathod: HttpMethod

// meathod = "DELETE"
// meathod = "POST"


// type Users = {
//     readonly _id: string,
//     name: string
// }

// type FetchData = {status: 200, user: Users} | { status: 401, error: string}


// function getUserData(): FetchData{
//     return {
//         status: 200,
//         user: {
//             _id: "000",
//             name: "Pruthviraj"
//         }
//     }
// }



// // Narrowing
// // Type Narrowing in TypeScript is the process of reducing a variable's possible types by using conditions or checks, so TypeScript can determine the specific type being used at that point in the code.

// type Admin = {
//     name: string,
//     deleteAll: () => void
// }

// type TeamLead = {
//     name: string,
//     manageTeam: () => void
// }

// type RegularUser = {
//     name: string,
// }

// function perFormAction(user: Admin | TeamLead | RegularUser): void{
//     if("deleteAll" in user){
//         user.deleteAll()
//     } else if("manageTeam" in user){
//         user.manageTeam()
//     } else {
//         console.log(`hello, ${user.name}`)
//     }
// }

// class Admin {
//     name: string
    
//     deleteAll(): void {
//         console.log(`${this.name} delete all`)
//     }

//     constructor(name: string){
//         this.name = name
//     }
// }

// class Manager {
//     name: string
//     manageTeam(): void {
//         console.log(`${this.name} is managing the team`)
//     }

//     constructor(name: string){
//         this.name = name
//     }
// }

// class Employee{
//     name: string

//     constructor(name: string){
//         this.name = name
//     }
// }

// function greetUser(user: Admin | Manager | Employee){
//     if(user instanceof Admin){
//         console.log(`hello Admin`)
//         user.deleteAll()
//     } 

//     if(user instanceof Manager){
//         console.log(`hello Manager`)
//     }

//     if(user instanceof Employee){
//         console.log(`hello Employee`)
//     }
// }

// const user = new Admin("pruthviraj")
// greetUser(user)



// // optional chaining
// type User = {
//     name: string;
//     address?: {
//         city?: string
//     }
// }

// function cityOf(user: User | undefined){
//     return user?.address?.city
// }


// nullish ??
// a ?? b uses b only when a is null or undefined.
// const query: {
//     limit?: number
// } = { limit: 0}

// const a = query.limit || 10; 
// // 10, bcoz 0 is falsy

// const b = query.limit ?? 10
// // 0 bcoz 0 is is not null or undefined

// // interface and extend keyword
// interface User {
//     id: string,
//     name: string
// }

// interface Mentor extends User{
//     age: number
// }

// // let user : Mentor = {
// //     id: "101",
// //     name: "pruthviraj",
// //     age: 21
// // }


// // The same idea with type `
// type UserT = {
//     id: string,
//     name: string
// }

// type MentorT = User & {
//     age: number
// }

// let user : MentorT


// Interfaces support declaration merging.
// interface User {
//     name: string
// }

// TypeScript automatically combines them.
// now user contains
// interface User {
//     age: number
// }


// But you cannot declare the same type alias twice.
// type User = {
//     name: string
// }

// type User = {
//     age: number
// }


// ERROR handling interfase vs type alises
// interface User {
//     age: number;
// }

// TypeScript immediately gives an error because Admin cannot change the inherited age property from number to string.
// interface Admin extends User{
//     age: string
// }

// With intersection types:
// type User = {
//     age: number
// }

// // This technically creates an intersection, but age becomes never because a value cannot simultaneously be a number and a string.
// // will give error while using
// type Admin = User &{
//     age: string
// }




// unknown
// you receive some data from an API, but you don't know what type of data
// let fromApi: unknown = JSON.parse('{"title":"TS"}');

// // Error: 'fromApi' is of type 'unknown'
// // fromApi.title

// if(typeof fromApi === "object" && fromApi != null && "title" in fromApi){
//     console.log(fromApi.title)
// }


// TypeScript doesn't know the exact type of a variable, but you know what it actually contains.
// function fetchResponse() {
//     return JSON.parse('{"status": "ok"}') as {status: string}
// }

// const data = fetchResponse()


// SATISFIES
// // checks that the object satisfies the User structure,
// type User = {
//     id: string,
//     name: string
// }

// const user = {
//     id: "101",
//     name: "pavan"
// } satisfies User


// keyof
// can access keys of object
// interface User {
//     id: "101",
//     name: string
// }

// // "_id" | "name" | "role"
// type keys = keyof User

// // let key: keys
// const userKeys: keys[] = ["id", "name"]
// console.log(userKeys)



// typeof

// let user = {
//     id: "101",
//     name: "pavan"
// }
// type User = typeof user


// const
//  freeze a value to its exact literals
let userNames = ["pruthviraj", "disha"] as const

// error
// userNames.pop()




// enum
// a set of named constants.
// enum Role{
//     Admin = "admin",
//     Manager = "manager",
//     Employee = "employee"
// }

// enum JobStatus {
//     Applied,
//     Interview,
//     Rejected,
//     Offered
// }

// let ststus = JobStatus.Applied;
// console.log(ststus)




// GENRICS
// Generics allow us to create reusable functions, interfaces, classes, and types that work with different data types without losing type safety.
// first T is for It tells TypeScript, "I'll decide the type when this function is called."
// second T is for input parameter have that type
// third  return value must have that same type 
function getValue<T>(value: T): T {
    return value
}

function getFirstElement<T>(arr: T[]): T | undefined {
    return arr[0]
}

let first = getFirstElement(["a", "b", 1])

if(typeof first === "string"){
    console.log(first.toUpperCase())
}