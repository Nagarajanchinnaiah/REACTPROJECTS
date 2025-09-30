import React from "react";

export default function ObjectExample()
{
    const user={
        id:101,
        name:"Nagarajan",
        email:"naga@gmail.com",
        role:"Developer",
        location:"Pudukkottai"
    }

    return(
        <>
        <ol>
            {
                Object.entries(user).map(([key, value])=>(
                    <li key={key}>
                        <strong>{key} : {value} </strong>
                    </li>
                ))
            }
        </ol>
        </>
    )
}