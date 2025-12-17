import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

interface Student {
    id: number;
    name: string;
    course: string;
    email: string;
    phone: string;
}

function Read() {
    const {id} = useParams<{id: string}>();
    const [student, setStudent] = useState<Student | null>(null);

    useEffect(() => {
        axios.get(`http://localhost:8800/read/${id}`)
        .then((res) => setStudent(res.data))
        .catch((err) => console.error(err))
    }, [id]);

    if (!student) {
        return <div>Loading student...</div>;
    }

    return (
    <>
        <div>
            <h1>Student Details</h1>
        </div>
        <div>
            <label htmlFor="">Name: {student.name}</label>
            <br />
            <label htmlFor="">Course: {student.course}</label>
            <br />
            <label htmlFor="">Email: {student.email}</label>
            <br />
            <label htmlFor="">Phone No: {student.phone}</label>
            <br />
        </div>
        <div>
            <Link to="/">Back</Link>
            <button>Update</button>
        </div>
    </>
    )
}

export default Read