package com.sathyabma.studentportal.reposistory;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.sathyabma.studentportal.model.Student;

public interface StudentRepository extends MongoRepository<Student, String> {
    // Custom method to search by department
    List<Student> findByDepartmentContainingIgnoreCase(String department);
}