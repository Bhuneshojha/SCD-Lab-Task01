
import "./App.css";
import Navbar from "./components/Navbar";
import Breadcrumb from "./components/Breadcrumb";
import StudentCard from "./components/StudentCard";
import AppPagination from "./components/AppPagination";
import Alert from "./components/Alert";
import Footer from "./components/Footer";

const students = [
  {
    id: 101,
    name: "bhunesh ojha",
    major: "Computer Science",
    year: 2,
    gpa: 3.91,
    tag: ".btn-outline-primary",
  },
  {
    id: 102,
    name: "Karan ojha",
    major: "IT",
    year: 2,
    gpa: 3.8,
    tag: ".btn-outline-danger",
  },
  {
    id: 103,
    name: "Aliza yousuf",
    major: "cyber security",
    year: 3,
    gpa: 2.5,
    tag: ".btn-outline-danger",
  },
  {
    id: 104,
    name: "Amir khan",
    major: "Computer Science",
    year: 4,
    gpa: 3.0,
    tag: ".btn-outline-danger",
  },
];

export default function App() {
  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <Navbar />

      <main
        className="container my-3 flex-grow-1"
        style={{ maxWidth: "1064px" }}
      >
        <Breadcrumb />

        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="fs-2 text-dark m-0 fw-normal">
            Page Header
          </h1>

          <button className="btn btn-navy-flat px-3 py-2 rounded-1">
            Add New Student
          </button>
        </div>

        {/* Student Cards Grid */}
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-4 justify-content-center align-items-start mb-4">
          {students.map((student) => (
            <div
              className="col d-flex justify-content-center align-items-start"
              key={student.id}
            >
              <StudentCard {...student} />
            </div>
          ))}
        </div>

        <div className="d-flex justify-content-center mb-4">
          <AppPagination />
        </div>

        <Alert message="Student records have been successfully updated." />
      </main>

      <Footer />
    </div>
  );
}
