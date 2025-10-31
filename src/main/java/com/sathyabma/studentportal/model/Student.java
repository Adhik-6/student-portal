package com.sathyabma.studentportal.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "students")
public class Student {

    @Id
    private String id;
    private String name;
    private String roll;
    private int marks;
    private String department;

    // Default constructor
    public Student() {}

    // Parameterized constructor
    public Student(String name, String roll, int marks, String department) {
        this.name = name;
        this.roll = roll;
        this.marks = marks;
        this.department = department;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getRoll() { return roll; }
    public void setRoll(String roll) { this.roll = roll; }

    public int getMarks() { return marks; }
    public void setMarks(int marks) { this.marks = marks; }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
}