import React from "react";

export default function UserList(){
    const users=[
        {id:1, name:"Nagarajan", email:"nagarajan@gmail.com"},
        {id:2, name:"Rajan", email:"rajan@gmail.com"},
        {id:3, name:"Naga", email:"naga@gmail.com"},
        {id:4, name:"Vinoth", email:"Vinoth@gmail.com"},
        {id:5, name:"Kumar", email:"kumar@gmail.com"},
    ]

    return(
        <>
        <h2>Array of Object Value Example</h2>
        <ol>
            {
                users.map((user)=>(
                    <li key={user.id}>{user.name} - {user.email}</li>
                ))
            }
        </ol>


         <ul>
            {
                users.map((user)=>(
                    <li key={user.id}>{user.name} - {user.email}</li>
                ))
            }
        </ul>
        </>
    )
}