import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Create() {
    const navigate = useNavigate();

    const [formData, setFormData] = React.useState({
        name: '',
        course: '',
        email: '',
        phone: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:8800/student/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                navigate("/");
            } else {
                console.error("Failed to create student");
            }
        } catch (error) {
            console.error("Error creating student:", error);
        }
    };

    return (
        <>
            <div>
                <div>
                    <h1>Create Student</h1>
                </div>
                <div>
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="name">Name
                            <input
                                type="text"
                                name="name"
                                id="name"
                                placeholder="Please enter a name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </label>
                        <label htmlFor="course">Course
                            <input
                                type="text"
                                name="course"
                                id="course"
                                placeholder="Please enter a course"
                                value={formData.course}
                                onChange={handleChange}
                                required
                            />
                        </label>
                        <label htmlFor="email">Email
                            <input
                                type="email"
                                name="email"
                                id="email"
                                placeholder="Please enter an email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </label>
                        <label htmlFor="phone">Phone Number
                            <input
                                type="text"
                                name="phone"
                                id="phone"
                                placeholder="Please enter a phone number"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        </label>
                        <div>
                            <Link to='/'>back</Link>
                            <button type="submit">Submit</button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Create