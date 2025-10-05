import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [users, setUsers] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [age, setAge] = useState('')

  // fetching users from the backend
  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = () => {
    fetch('https://myfirstserver-production.up.railway.app/api/users')
      .then(response => response.json())
      .then(data => setUsers(data))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Sending new user to backend
    fetch('https://myfirstserver-production.up.railway.app/api/users', {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, age })
    })
    .then(response => response.json())
    .then(newUser => {

      // clear form and refresh user list
      setName('')
      setEmail('')
      setAge('')
      fetchUsers()
    })
  }

  const deleteUser = async (userId) => {
    try {
      await fetch(`https://myfirstserver-production.up.railway.app/api/users/${userId}`, {
        method: 'DELETE'
      })

      // Refresh the user lst
      const updatedUsers = users.filter(user => user._id !== userId);
      setUsers(updatedUsers);
    } catch (error) {
      console.error('Delete failed:', error);
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ marginBottom: '50px' }}>User Management System</h1>

      {/* Add User Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '30px' }}>
        <h3 style={{ marginLeft: '7px' }}>Add New User</h3>
        <div style={{ marginTop: '-10px' }}>
          <input
            type='text'
            placeholder='Name'
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ margin: '5px', padding: '8px' }}
          />
        </div>
        <div>
          <input 
            type="email" 
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ margin: '5px', padding: '8px' }}
          />
        </div>
        <div>
          <input 
            type="number" 
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
            style={{ margin: '5px', padding: '8px' }}
          />
        </div>
        <button type='submit' style={{ margin: '5px', padding: '8px 15px' }}>
          Add User
        </button>
      </form>

      {/* Users List */}
      <div>
        <h3>Users ({users.length})</h3>
        {users.map(user => (
          <div key={user._id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Age:</strong> {user.age}</p>
            <p><strong>ID:</strong> {user._id}</p>
            <button onClick={() => deleteUser(user._id)} style={{ margin: '5px', padding: '8px 15px' }}>Delete the user</button>
          </div>
        ))}
      </div>
    </div>
  )
}
export default App
