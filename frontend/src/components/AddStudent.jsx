import { useState } from "react";
import { useNavigate } from "react-router-dom";
import StudentService from "../services/StudentService";

const AddStudent = () => {
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    roll: "",
    marks: "",
    department: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await StudentService.addStudent(student);
      navigate("/"); // Redirect to student list
    } catch (error) {
      console.error("Error adding student:", error);
    }
  };

  return (
    <div className="container mt-4 d-flex flex-column align-items-center">
      <h2>Add New Student</h2>
      <form style={{minWidth: "320px"}} onSubmit={handleSubmit}>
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

      <div className="d-flex justify-content-around">
        <button type="submit" className="btn btn-primary me-2">
          Add Student
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate("/")}
        >
          Cancel
        </button>
      </div>
      </form>
    </div>
  );
};

export default AddStudent;