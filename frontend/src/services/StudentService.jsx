import axios from "axios";

// Backend base URL
const API_URL = "http://localhost:8080/api/students";

class StudentService {
  // Get all students
  getAllStudents() {
    return axios.get(API_URL);
  }

  // Get student by ID
  getStudentById(id) {
    return axios.get(`${API_URL}/${id}`);
  }

  // Add new student
  addStudent(student) {
    return axios.post(API_URL, student);
  }

  // Update student
  updateStudent(id, student) {
    return axios.put(`${API_URL}/${id}`, student);
  }

  // Delete student
  deleteStudent(id) {
    return axios.delete(`${API_URL}/${id}`);
  }

  // Search students by department
  searchByDepartment(department) {
    return axios.get(`${API_URL}/search`, {
      params: { department: department },
    });
  }
}

// Export a single instance
export default new StudentService();