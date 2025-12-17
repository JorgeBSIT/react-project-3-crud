import React from 'react'
import { Link } from 'react-router-dom'

function Read() {
  return (
    <>
        <div>
            <h1>Student Details</h1>
        </div>
        <div>
            <label htmlFor=""></label>
            <br />
            <label htmlFor=""></label>
            <br />
            <label htmlFor=""></label>
            <br />
            <label htmlFor=""></label>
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