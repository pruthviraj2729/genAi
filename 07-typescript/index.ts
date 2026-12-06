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

class Admin {
    name: string
    
    deleteAll(): void {
        console.log(`${this.name} delete all`)
    }

    constructor(name: string){
        this.name = name
    }
}

class Manager {
    name: string
    manageTeam(): void {
        console.log(`${this.name} is managing the team`)
    }

    constructor(name: string){
        this.name = name
    }
}

class Employee{
    name: string

    constructor(name: string){
        this.name = name
    }
}

function greetUser(user: Admin | Manager | Employee){
    if(user instanceof Admin){
        console.log(`hello Admin`)
        user.deleteAll()
    } 

    if(user instanceof Manager){
        console.log(`hello Manager`)
    }

    if(user instanceof Employee){
        console.log(`hello Employee`)
    }
}

const user = new Admin("pruthviraj")
greetUser(user)