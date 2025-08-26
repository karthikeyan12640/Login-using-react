import { useEffect, useState } from 'react'
import './App.css'

const departments = ['CSE', 'ECE', 'AI & DS', 'IT', 'EEE', 'MECH', 'CIVIL']

const App = () => {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <center>
    <div className="app-container">
      <div className="form-switcher">
        <button onClick={() => setIsLogin(true)}>Login</button>
        <button onClick={() => setIsLogin(false)}>Register</button>
      </div>
      {isLogin ? <LoginForm /> : <RegistrationForm />}
    </div>    </center>
  )
}

const LoginForm = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    document.title = `User: ${username}`
  }, [username])

  const login = e => {
    e.preventDefault()
    alert(`Logged in with\nUsername: ${username}\nPassword: ${password}`)
  }

  return (
    <form className="form-container" onSubmit={login}>
      <h2>Login</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
      />
      <button type="submit">Login</button>
    </form>
  )
}

const RegistrationForm = () => {
  const [name, setName] = useState('')
  const [dob, setDob] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [dept, setDept] = useState(departments[0])

  useEffect(() => {
    document.title = `User: ${name}`
  }, [name])

  const register = e => {
    e.preventDefault()
    alert(`Registered:\nName: ${name}\nDOB: ${dob}\nEmail: ${email}\nPhone: ${phone}\nDepartment: ${dept}`)
  }

  return (
    <form className="form-container" onSubmit={register}>
      <h2>Registration</h2>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />
      <input
        type="date"
        value={dob}
        onChange={e => setDob(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
      />
      <input
        type="tel"
        placeholder="Phone Number"
        value={phone}
        onChange={e => setPhone(e.target.value)}
        required
      />
      <select value={dept} onChange={e => setDept(e.target.value)}>
        {departments.map(dep => (
          <option key={dep} value={dep}>
            {dep}
          </option>
        ))}
      </select>
      <button type="submit">Register</button>
    </form>
  )
}

export default App
