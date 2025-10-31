import { useState, useEffect } from "react";
import StudentService from "../services/StudentService";
import { Link } from "react-router-dom";

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [searchDept, setSearchDept] = useState("");

  // Fetch students
  const fetchStudents = async () => {
    try {
      const response = await StudentService.getAllStudents();
      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Delete student
  const deleteStudent = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        await StudentService.deleteStudent(id);
        fetchStudents(); // Refresh list
      } catch (error) {
        console.error("Error deleting student:", error);
      }
    }
  };

  // Search by department
  const searchByDepartment = async () => {
    if (searchDept.trim() === "") {
      fetchStudents();
    } else {
      try {
        const response = await StudentService.searchByDepartment(searchDept);
        setStudents(response.data);
      } catch (error) {
        console.error("Error searching students:", error);
      }
    }
  };

  return (
    <div className="container mt-4">
      <h2>Student Portal</h2>

      {/* Search */}
      <div className="mb-4 d-flex justify-content-center">
        <input
          type="text"
          className="form-control me-2"
          placeholder="Search by Department"
          value={searchDept}
          onChange={(e) => setSearchDept(e.target.value)}
        />
        <button className="btn btn-primary" onClick={searchByDepartment}>
          Search
        </button>
        <Link to="/add" className="btn btn-success">
          Add
        </Link>
      </div>

      {/* Table */}
      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Roll</th>
            <th>Marks</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length > 0 ? (
            students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.roll}</td>
                <td>{student.marks}</td>
                <td>{student.department}</td>
                <td>
                  <Link
                    to={`/edit/${student.id}`}
                    className="btn btn-sm btn-warning me-2"
                  >
                    Edit
                  </Link>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => deleteStudent(student.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No students found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;