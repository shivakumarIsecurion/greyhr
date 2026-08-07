import React, { useState } from 'react'
import { Icon } from '@iconify/react'
import greythr from '../assets/greythr-logo.png'
import dashboard from '../assets/greythrdashboard.png'

function Login() {
    const [formData, setFormData] = useState({ loginId: '', password: '' })
    const [errors, setErrors] = useState({})
    const [showPassword, setShowPassword] = useState(false)

    const handleChange = (e) => {
        const { id, value } = e.target
        setFormData((prev) => ({ ...prev, [id]: value }))

        if (errors[id]) {
            setErrors((prev) => ({ ...prev, [id]: '' }))
        }
    }

    const validateForm = () => {
        const newErrors = {}

        if (!formData.loginId.trim()) {
            newErrors.loginId = 'Login ID is required'
        }

        if (!formData.password.trim()) {
            newErrors.password = 'Password is required'
        }

        return newErrors
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const validationErrors = validateForm()
        setErrors(validationErrors)

        if (Object.keys(validationErrors).length > 0) {
            return
        }

        console.log('Login submitted', formData)
    }

    return (
        <div className='w-full min-h-screen flex items-center'>
            <div className='max-w-7xl w-full mx-auto justify-around px-8 flex gap-10'>
                <div className='max-w-md flex-1 shadow-xl rounded-2xl p-10 '>
                    <div className='flex flex-col items-center'>
                        <img src={greythr} alt="greythr" className='w-[200px] ' />
                        <h3 className='text-2xl font-bold text-[#394657] mt-10'>Hello there! 👋</h3>
                    </div>
                    <div className='mt-12'>
                        <form onSubmit={handleSubmit} className='space-y-4 max-w-md flex flex-col'>
                            {errors.loginId || errors.password ? (
                                <p className='text-sm font-normal text-center rounded-md bg-[#fff7eb] py-5'>
                                    Username and password is required.
                                </p>
                            ) : null}
                            <div className='flex flex-col gap-2'>
                                <label htmlFor='loginId' className='text-gray-500 text-xs font-normal'>Login Id</label>
                                <input
                                    id='loginId'
                                    type='text'
                                    value={formData.loginId}
                                    onChange={handleChange}
                                    placeholder='Employee No'
                                    className='w-full text-sm font-normal rounded-md border-gray-300 py-1.5 px-3 border focus:ring-4 focus:ring-[#3b82f680] outline-none transition-all'
                                />
                            </div>
                            <div className='flex flex-col gap-2'>
                                <label htmlFor='password' className='text-gray-500 text-xs font-normal'>Password</label>
                                <div className='relative'>
                                    <input
                                        id='password'
                                        type={showPassword ? 'text' : 'password'}
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder='Password'
                                        className='w-full text-sm font-normal rounded-md border focus:ring-4 focus:ring-[#3b82f680] border-gray-300 py-1.5 px-3 pr-10 outline-none transition-all'
                                    />
                                    <button
                                        type='button'
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#5473e3] cursor-pointer'
                                        aria-label='Toggle password visibility'
                                    >
                                        <Icon icon={showPassword ? 'mdi:eye-off' : 'mdi:eye'} className='text-lg' />
                                    </button>
                                </div>
                            </div>
                            <div className='flex items-center justify-end text-sm'>
                                <button className='text-[#5475e3] font-normal cursor-pointer'>Forgot Password?</button>
                            </div>
                            <div className='flex items-center justify-center pt-2'>
                                <button type='submit' className='px-5 py-2 rounded-md bg-[#5473e3] text-white text-sm font-medium cursor-pointer transition'>
                                    Login
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
                <div className='hidden md:block'>
                    <img src={dashboard} alt="dashboard" className='h-[500px]' />
                </div>
            </div >
        </div >
    )
}

export default Login