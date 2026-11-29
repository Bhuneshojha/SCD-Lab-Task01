function ProductCard({ title, price, image, category }) {
  return (
    <div className="col-12 col-sm-6 col-lg-3">
      <div className="card shadow-sm h-100">
        <img src={image} className="card-img-top" alt={title} />
        <div className="card-body text-center">
          <h5 className="card-title">{title}</h5>
          <p className="text-muted">{category}</p>
          <h4 className="text-primary fw-bold">${price}</h4>
        </div>
      </div>
    </div>
  )
}

export default ProductCard