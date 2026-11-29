import { useState, useEffect } from 'react'
import UserCard from '../components/UserCard'
import { getUsers } from '../services/userService'

function UsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadUsers() {
      try {
        setLoading(true)
        setError('')
        const data = await getUsers()
        setUsers(data.users)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadUsers()
  }, [])

  return (
    <div className="container py-4">
      <h1 className="text-center fw-bold mb-4">User Directory</h1>

      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Fetching users...</p>
        </div>
      )}

      {error && (
        <div className="alert alert-danger text-center">{error}</div>
      )}

      {!loading && !error && (
        <div className="row g-4">
          {users.map((user) => (
            <UserCard
              key={user.id}
              name={`${user.firstName} ${user.lastName}`}
              email={user.email}
              phone={user.phone}
              image={user.image}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default UsersPage