import axios from 'axios';
import React, { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

interface Student {
    id: number,
    name: string,
    course: string,
    email: string,
    phone: string
}

function Update() {
    const {id} = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [formData, setFormData] = React.useState<Student>({
        id: Number(id),
        name: '',
        course: '',
        email: '',
        phone: ''
    });

    const [loading, setLoading] = React.useState(true);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    useEffect(() => {
        axios.get(`http://localhost:8800/read/${id}`)
        .then((res) => setFormData(res.data))
        .catch((err) => console.error(err))
    }, [id]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        axios.put(`http://localhost:8800/update/${id}`, formData)
        .then(() => navigate('/'))
        .catch(err => console.error(err));
    };

    // if (loading) {
    //     return <div className="text-center mt-5">Loading...</div>;
    // }

    return (
        <>
            <div>
                <div>
                    <h1>Update Student</h1>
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

export default Update