package com.sathyabma.studentportal.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.sathyabma.studentportal.model.Student;
import com.sathyabma.studentportal.reposistory.StudentRepository;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    // Constructor injection
    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // Get all students
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // Get a student by ID
    public Student getStudentById(String id) {
        Optional<Student> student = studentRepository.findById(id);
        return student.orElse(null);
    }

    // Add a new student
    public Student addStudent(Student student) {
        return studentRepository.save(student);
    }

    // Update an existing student
    public Student updateStudent(String id, Student updatedStudent) {
        Optional<Student> optionalStudent = studentRepository.findById(id);
        if(optionalStudent.isPresent()) {
            Student student = optionalStudent.get();
            student.setName(updatedStudent.getName());
            student.setRoll(updatedStudent.getRoll());
            student.setMarks(updatedStudent.getMarks());
            student.setDepartment(updatedStudent.getDepartment());
            return studentRepository.save(student);
        } else {
            return null; // or throw exception
        }
    }

    // Delete a student
    public void deleteStudent(String id) {
        studentRepository.deleteById(id);
    }

    // Search students by department
    public List<Student> searchByDepartment(String department) {
        return studentRepository.findByDepartmentContainingIgnoreCase(department);
    }
}