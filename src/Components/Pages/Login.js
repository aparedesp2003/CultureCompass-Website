import React from 'react'
import './LoginStyles.css'
import { Link } from 'react-router-dom'

function Login() {
    return (
        <div className='login template d-flex justify-content-center align-items-center vh-100 bg-secondary'>
            <div className=' form_container p-5 rounded bg-white'>
                <form>
                    <h3 className='text-center'>Log In</h3>
                    <div className='mb-2'>
                        <label htmlFor='email'>Email</label>
                        <input type='email' placeholder='Enter Email' className='form-control' />
                    </div>
                    <div className='mb-2'>
                        <label htmlFor='password'>Password</label>
                        <input type='password' placeholder='Enter Password' className='form-control'></input>
                    </div>
                    <div className='mb-2'>
                        <input type='checkbox' className='custom-control custom-checkbox' id='check' />
                        <label htmlFor='check' className='custom-input-label ms-2'>
                            Remember me
                        </label>
                    </div>
                    <div className='d-grid'>
                        <button className='btn btn-success'>Sign In</button>
                    </div>
                    <p className='text-end mt-2'>
                        <Link to="/forgot-password">Forgot Password?</Link>
                        <Link to="/signup" className='ms-2'>Sign Up</Link>
                        <Link to="/" className='ms-2'>Return Home</Link>
                    </p>
                </form>
            </div>
        </div>
    )
}

export default Login