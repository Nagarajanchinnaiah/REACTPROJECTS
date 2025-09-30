import React from "react";

export default function OrderedList(){
    const fruits=['Apple', 'Banana', 'Orange', 'Mango', 'Pineapple']

    return(
        <>
        <div>
            <h2>Ordered List of Fruits</h2>
            {/* <ol>
                {
                    fruits.map((fruit, index)=>(
                        <li key={index}>{fruit}
                        </li>
                    ))
                }
            </ol> */}


            <ul>
                {
                    fruits.map((fruit, index)=>(
                        <li key={index}>{fruit}</li>
                    ))
                }
            </ul>

            <table border={1} cellPadding={10} cellSpacing={5}>
                <thead>
                    <tr>
                        <th>S.No</th>
                        <th>Fruit Name</th>

                    </tr>
                </thead>
                <tbody>
                    {
                        fruits.map((fruit, index)=>(
                            <tr key={index}>
                                <td>{index+1}</td>
                                <td>{fruit}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>

            <select>
                <option>Please Select any one fruit</option>
                {
                    fruits.map((fruit, index)=>(
                        <option key={index} value={fruit}>{fruit}</option>
                    ))
                }
            </select>
        </div>
        </>
    )
}