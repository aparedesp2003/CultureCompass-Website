import React from 'react'
import './LoginStyles.css'
import { Link } from 'react-router-dom'

function SignUp() {
    return (
        <div className='signup template d-flex justify-content-center align-items-center vh-100 bg-secondary'>
            <div className=' form_container p-5 rounded bg-white'>
                <form>
                    <h3 className='text-center'>Sign Up</h3>
                    <div className='mb-2'>
                        <label htmlFor='fname'>First Name</label>
                        <input type='text' placeholder='Enter First Name' className='form-control' />
                    </div>
                    <div className='mb-2'>
                        <label htmlFor='lname'>Last Name</label>
                        <input type='text' placeholder='Enter Last Name' className='form-control' />
                    </div>
                    <div className='mb-2'>
                        <label htmlFor='email'>Email</label>
                        <input type='email' placeholder='Enter Email' className='form-control' />
                    </div>
                    <div className='mb-2'>
                        <label htmlFor='password'>Password</label>
                        <input type='password' placeholder='Enter Password' className='form-control'></input>
                    </div>
                    <div className='d-grid mt-2'>
                        <button className='btn btn-success'>Sign Up</button>
                    </div>
                    <p className='text-end mt-2'>
                        Already Registered?<Link to="/login" className='ms-2'>Log In</Link>
                    </p>
                    <p className='text-end mt-2'>
                        Want to Return Home?<Link to="/" className='ms-2'>Return Home</Link>
                    </p>
                </form>
            </div>
        </div>
    )
}
export default SignUp