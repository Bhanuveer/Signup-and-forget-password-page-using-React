import { useState } from 'react'

const initialChange = {
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
    hintWord: '',
    logoutEverywhere: true,
    showPasswords: false,
}

function ChangePasswordForm({ onBackToAuth }) {
    const [formData, setFormData] = useState(initialChange)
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

        if (!formData.currentPassword || !formData.newPassword) {
            setMessage('Please fill all required password fields.')
            return
        }

        if (formData.newPassword !== formData.confirmNewPassword) {
            setMessage('New passwords do not match.')
            return
        }

        if (String(formData.newPassword).length < 8) {
            setMessage('Use at least 8 characters for the new password.')
            return
        }

        setMessage('Password changed successfully.')
    }

    function handleReset() {
        setFormData(initialChange)
        setMessage('Change password form cleared.')
    }

    return (
        <form className="auth-form" onSubmit={handleSubmit}>
            <h2>Change Password</h2>
            <p className="form-note">Update your password and security options.</p>

            <label>
                Current password
                <input
                    type={formData.showPasswords ? 'text' : 'password'}
                    name="currentPassword"
                    value={formData.currentPassword}
                    onChange={handleChange}
                />
            </label>

            <div className="two-col">
                <label>
                    New password
                    <input
                        type={formData.showPasswords ? 'text' : 'password'}
                        name="newPassword"
                        value={formData.newPassword}
                        onChange={handleChange}
                    />
                </label>

                <label>
                    Confirm new password
                    <input
                        type={formData.showPasswords ? 'text' : 'password'}
                        name="confirmNewPassword"
                        value={formData.confirmNewPassword}
                        onChange={handleChange}
                    />
                </label>
            </div>

            <label>
                Password hint (single word)
                <input
                    type="text"
                    name="hintWord"
                    list="hint-options"
                    placeholder="Optional"
                    value={formData.hintWord}
                    onChange={handleChange}
                />
                <datalist id="hint-options">
                    <option value="pet" />
                    <option value="city" />
                    <option value="color" />
                    <option value="book" />
                </datalist>
            </label>

            <label className="inline-control">
                <input
                    type="checkbox"
                    name="logoutEverywhere"
                    checked={formData.logoutEverywhere}
                    onChange={handleChange}
                />
                Logout from all devices after password change
            </label>

            <label className="inline-control">
                <input
                    type="checkbox"
                    name="showPasswords"
                    checked={formData.showPasswords}
                    onChange={handleChange}
                />
                Show password fields
            </label>

            <div className="button-row">
                <button type="submit">Update Password</button>
                <button type="button" className="muted" onClick={handleReset}>
                    Reset
                </button>
            </div>

            <button type="button" className="text-link" onClick={onBackToAuth}>
                Back to login and signup
            </button>

            {message && <p className="message">{message}</p>}
        </form>
    )
}

export default ChangePasswordForm
