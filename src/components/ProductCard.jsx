function ProductCard({ id, name, price, category, description, image }) {
  return (
    <div key={id} className="col-lg-3 col-md-4 col-sm-6 mb-4 d-flex">
      <div className="card h-100 w-100">
        <img 
          src={image} 
          className="card-img-top" 
          alt={name}
          style={{ height: '180px', objectFit: 'cover' }}
        />
        <div className="card-body d-flex flex-column">
          <span className="badge bg-danger mb-2 align-self-start">{category}</span>
          <h6 className="card-title">{name}</h6>
          <p className="card-text small text-muted flex-grow-1">{description}</p>
          <div className="d-flex justify-content-between align-items-center mt-2">
            <h5 className="text-danger mb-0">฿{price.toLocaleString()}</h5>
            <button className="btn btn-sm btn-outline-primary">
              ⚡ ADD TO CART
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;