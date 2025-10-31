import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import StudentService from "../services/StudentService";

const EditStudent = () => {
  const { id } = useParams(); // Get student ID from URL
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    roll: "",
    marks: "",
    department: "",
  });

  // Fetch student by ID
  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const response = await StudentService.getStudentById(id);
        setStudent(response.data);
      } catch (error) {
        console.error("Error fetching student:", error);
      }
    };
    fetchStudent();
  }, [id]);

  // Handle form input change
  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await StudentService.updateStudent(id, student);
      navigate("/"); // Redirect to student list
    } catch (error) {
      console.error("Error updating student:", error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Edit Student - {student.name}</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={student.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Roll</label>
          <input
            type="text"
            name="roll"
            className="form-control"
            value={student.roll}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Marks</label>
          <input
            type="number"
            name="marks"
            className="form-control"
            value={student.marks}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Department</label>
          <input
            type="text"
            name="department"
            className="form-control"
            value={student.department}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-success me-2">
          Update
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate("/")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default EditStudent;