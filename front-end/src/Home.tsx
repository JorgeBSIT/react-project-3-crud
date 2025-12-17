import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

interface Student {
    id: ''
    name: ''
    course: ''
    email: ''
    phone: ''
}

function Home() {
    // const [data, setData] = useState([]);
    const [data, setData] = useState<Student[]>([])

    useEffect(() => {
        axios.get<Student[]>("http://localhost:8800/")
        .then((res) => setData(res.data))
        .catch((err) => console.error(err))
    }, []);

    return (
        <>
            <div>
                <div>
                    <h1>Student List</h1>
                </div>
                <div>
                    <Link to='/create'>Add+</Link>
                </div>
                <table>
                    <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Course</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Action</th>
                    </tr>
                    </thead>
                    <tbody>
                        {data.map((student) => (
                            <tr key={student.id}>
                                <td>{student.id}</td>
                                <td>{student.name}</td>
                                <td>{student.course}</td>
                                <td>{student.email}</td>
                                <td>{student.phone}</td>
                                <td>
                                    <Link to={`read/${student.id}`}>Read</Link>
                                    <button>Update</button>
                                    <button>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default Home