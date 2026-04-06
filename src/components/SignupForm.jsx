import { useState } from 'react'

const initialSignup = {
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    department: 'Computer Science',
    dob: '',
    gender: 'Prefer not to say',
    about: '',
    agreeTerms: false,
}

function SignupForm({ onForgotPassword }) {
    const [formData, setFormData] = useState(initialSignup)
    const [message, setMessage] = useState('')

    function handleChange(event) {
        const { name, value, type, checked } = event.target
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }))
    }

    function handleSubmit(event) {
        event.preventDefault()

        if (!formData.fullName || !formData.email || !formData.password) {
            setMessage('Please complete all required fields.')
            return
        }

        if (formData.password !== formData.confirmPassword) {
            setMessage('Passwords do not match.')
            return
        }

        if (!formData.agreeTerms) {
            setMessage('Please accept terms to continue.')
            return
        }

        setMessage('Account created successfully. You can now login.')
    }

    return (
        <form className="auth-form" onSubmit={handleSubmit}>
            <h2>Signup</h2>
            <p className="form-note">Create a fresh account in under a minute.</p>

            <label>
                Full name
                <input
                    type="text"
                    name="fullName"
                    placeholder="Your name"
                    value={formData.fullName}
                    onChange={handleChange}
                />
            </label>

            <label>
                Email
                <input
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                />
            </label>

            <div className="two-col">
                <label>
                    Password
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                    />
                </label>

                <label>
                    Confirm password
                    <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                    />
                </label>
            </div>

            <div className="two-col">
                <label>
                    Department
                    <select
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                    >
                        <option>Computer Science</option>
                        <option>Mechanical</option>
                        <option>Electronics</option>
                        <option>Civil</option>
                    </select>
                </label>

                <label>
                    Date of birth
                    <input
                        type="date"
                        name="dob"
                        value={formData.dob}
                        onChange={handleChange}
                    />
                </label>
            </div>

            <fieldset className="radio-group">
                <legend>Gender</legend>
                <label>
                    <input
                        type="radio"
                        name="gender"
                        value="Male"
                        checked={formData.gender === 'Male'}
                        onChange={handleChange}
                    />
                    Male
                </label>
                <label>
                    <input
                        type="radio"
                        name="gender"
                        value="Female"
                        checked={formData.gender === 'Female'}
                        onChange={handleChange}
                    />
                    Female
                </label>
                <label>
                    <input
                        type="radio"
                        name="gender"
                        value="Prefer not to say"
                        checked={formData.gender === 'Prefer not to say'}
                        onChange={handleChange}
                    />
                    Prefer not to say
                </label>
            </fieldset>

            <label>
                About you
                <textarea
                    name="about"
                    rows="3"
                    placeholder="Hobbies, interests, skills..."
                    value={formData.about}
                    onChange={handleChange}
                />
            </label>

            <label className="inline-control">
                <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                />
                I agree to terms and privacy policy
            </label>

            <div className="button-row">
                <button type="submit">Create Account</button>
            </div>

            <button
                type="button"
                className="text-link"
                onClick={onForgotPassword}
            >
                Forgot password?
            </button>

            {message && <p className="message">{message}</p>}
        </form>
    )
}

export default SignupForm
