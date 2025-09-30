import React, {useState} from "react";

export default function ListDelete(){
    const [students, setStudents]=useState([
        {id:1, name:"Naga"},
        {id:2, name:"Deepak"},
        {id:3, name:"Vinoth"},
        {id:4, name:"Naveen"},
        
    ])

    const handelDelete=(id)=>{
        setStudents(students.filter((student)=> student.id !== id))
    }

    return(
        <>
        <div>
            <h2>Student List</h2>
            <ul>
                {
                    students.map((student)=>(
                        <li key={student.id}>
                            {student.name}

                            <button onClick={()=>handelDelete(student.id)}>Delete</button>
                        </li>
                    ))
                }
            </ul>

            {
                students.length===0 && (
                    <p style={{color:"red"}}>No Students Left in the List</p>
                )
            }
        </div>
        </>
    )
}