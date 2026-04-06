import { useState } from 'react'
import LoginForm from './components/LoginForm'
import SignupForm from './components/SignupForm'
import ForgotPasswordForm from './components/ForgotPasswordForm'
import ChangePasswordForm from './components/ChangePasswordForm'
import './App.css'

function App() {
  const [page, setPage] = useState('auth')

  function renderPageTitle() {
    if (page === 'forgot') return 'Forgot Password'
    if (page === 'change') return 'Change Password'
    return 'Authentication Forms'
  }

  function renderPageDescription() {
    if (page === 'forgot') {
      return 'Enter your details to verify your identity before resetting password.'
    }

    if (page === 'change') {
      return 'Set a new password and update your sign-in security settings.'
    }

    return 'Login and signup forms with a simple forgot password flow.'
  }

  return (
    <main className="page">
      <section className="intro">
        <p className="tag">Simple Auth UI</p>
        <h1>{renderPageTitle()}</h1>
        <p>{renderPageDescription()}</p>
      </section>

      {page === 'auth' && (
        <section className="forms-grid">
          <LoginForm onForgotPassword={() => setPage('forgot')} />
          <SignupForm onForgotPassword={() => setPage('forgot')} />
        </section>
      )}

      {page === 'forgot' && (
        <section className="single-form-wrap">
          <ForgotPasswordForm
            onBackToAuth={() => setPage('auth')}
            onVerified={() => setPage('change')}
          />
        </section>
      )}

      {page === 'change' && (
        <section className="single-form-wrap">
          <ChangePasswordForm onBackToAuth={() => setPage('auth')} />
        </section>
      )}
    </main>
  )
}

export default App
