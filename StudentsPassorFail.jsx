import React, { useState } from "react";
import "./Students.css"

export default function StudentPassofFailChecker() {
    const [name, setName] = useState('')
    const [marks, setMarks] = useState('')
    const [result, setResult] = useState('')

    const handleClear =()=>{
        setName('')
        setMarks('')
        setResult('')
    }

    const checkResult = () => {
        if (marks === '') {
            setResult('Please Enter Values')
        }
        else if (parseInt(marks) >= 35) {
            setResult(`${name} has Passed`)
        }
        else {
            setResult(`${name} is Failed`)
        }
    }

    return (
        <>
            <div className="container">
                <h2>Student Pass or Fail Checker</h2>

                <input type="text" placeholder="Enter Student Name"
                    value={name} onChange={(e) => setName(e.target.value)} />

                <input type="number" placeholder="Enter Marks" value={marks}
                    onChange={(e) => setMarks(e.target.value)} />

                <label>
                    <button onClick={checkResult}>Check Result</button> &nbsp;
                    <button onClick={handleClear}>Clear</button>
                </label>



                <h3 className="result">{result}</h3>
            </div>
        </>
    )
}