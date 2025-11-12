'use client'
// number(integer, float, double), string, boolean, undefined, null, array, obeject, void

// let age: undefined | number ;

// const name = "felix"

// let isOld:boolean | undefined

const students:Array<string> = ['Felix', 'cynthia', 'gentle']
const scores:number[] = [0, 3, 4, 5, 6, 6]
const users: User[]= [
    {
      id:1,
    name:'felix',
    department : 'Software Engineering',
    age:18
},
  {
    id:2,
    name:'gentuu',
    department : 'Software Engineering',
    age:10
},
  {
    id:3,
    name:'cynthia',
    department : 'Software Engineering',
    age:15
}
]


import { gentuu, User, UserProfile } from "../utils/type"

// another way of using pick 
// const getUser = (phone: UserProfile["phone"])=>

// const getUser: (id: number)=> User | undefined = (id: number) => {
//   const user = users.find((each) => each.id === id)
//   return user
  
// }





const Page = () => {
  return (
    <div>
      {users.map((user, index)=>(
        <div key={index} className="border  mb-5">
            <p>{user.name}</p>
            <p>{user.age}</p>
            <p>{user.department}</p>
        </div>
      ))}
    </div>
  )
}

export default Page
