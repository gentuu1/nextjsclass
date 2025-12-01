import gql from "graphql-tag";


export const typeDefs = gql`
   type Query{
        name:String,
        user:User
    }


    type User {
        firstname:String,
        lastname:String,
        isShort:Boolean
        posts :[Post]
    }

    type Post {
    title:String,
    description:String,
    date:String
    }
`

export const resolvers = {
    Query: {
        name: () => 'oluwaseunfunmi',
        user: () => ({
            firstname: 'oluwaseunfunmi', lastname: 'Omisore',
            isShort: true,
            posts: [
                { title: 'hello', description: 'just greeting', date: '26-11-2025' }
            ]
        })
    }
}