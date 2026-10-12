export default function AppPagination() {
  return (
    <nav aria-label="Student directory pages" className="student-pagination">
      <ul className="pagination mb-0">
        <li className="page-item disabled">
          <button className="page-link" disabled>
            Previous
          </button>
        </li>

        <li className="page-item active">
          <button className="page-link" aria-current="page">
            1
          </button>
        </li>

        <li className="page-item">
          <button className="page-link">2</button>
        </li>

        <li className="page-item">
          <button className="page-link">3</button>
        </li>

        <li className="page-item">
          <button className="page-link">Next</button>
        </li>
      </ul>
    </nav>
  );
}