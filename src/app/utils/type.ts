//export type User
//type of type omit and pick

export interface Product {
    id ?: number 
    title: string
    price: number
    image: string
}


export interface User {
    name: string,
    id:number
    department:string,
    age:number,
    address?: Address
}

export type Address = {
    number: number,
    street: string
    city: string
    country:string
}

// export type UserProfile = {
//     name:string
//     department: string
//     age:number
//     address: Address
//     phone: string
//     email:string
//     password:string

// }

// export type UserProfile = User & {
//     phone: string
//     email:string
//     password:string
// }

export interface UserProfile extends User {
    phone:string
    email:string
    password:string
}

// export type BasicUser = Pick<UserProfile, 'name' | 'phone'>
export type BasicUser = Omit<UserProfile, 'password' >

export type gentuu = Omit<User , 'address'>