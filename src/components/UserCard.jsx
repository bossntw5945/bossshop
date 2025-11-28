function UserCard({ id, name, role, email, phone, image }) {
  return (
    <div key={id} className="col-lg-4 col-md-6 mb-4 d-flex">
      <div className="card h-100 shadow-sm w-100">
        <div className="text-center p-3">
            <img 
                src={image} 
                className="rounded-circle mt-3" 
                alt={name}
                style={{ width: '100px', height: '100px', objectFit: 'cover' }}
            />
        </div>
        <div className="card-body text-center">
          <h5 className="card-title">{name}</h5>
          <p className="card-text">
            <span className="badge bg-primary">{role}</span>
          </p>
          <p className="card-text text-muted">
            <small>📧 {email}</small><br/>
            <small>📱 {phone}</small>
          </p>
        </div>
        <div className="card-footer bg-transparent border-0">
          <button className="btn btn-primary btn-sm w-100">
            VIEW CREW PROFILE
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserCard;