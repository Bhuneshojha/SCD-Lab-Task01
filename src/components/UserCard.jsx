function UserCard({ name, email, phone, image }) {
  return (
    <div className="col-12 col-sm-6 col-lg-3">
      <div className="card shadow-sm h-100">
        <img src={image} className="card-img-top" alt={name} />
        <div className="card-body text-center">
          <h5 className="card-title">{name}</h5>
          <p className="mb-1">{email}</p>
          <p className="text-muted mb-0">{phone}</p>
        </div>
      </div>
    </div>
  )
}

export default UserCard