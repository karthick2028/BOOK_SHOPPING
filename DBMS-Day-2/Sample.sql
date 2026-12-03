CREATE DATABASE IF NOT EXISTS college_normalization;
USE college_normalization;

DROP TABLE IF EXISTS StudentCourse;
DROP TABLE IF EXISTS InstructorCourse;
DROP TABLE IF EXISTS Teaching;
DROP TABLE IF EXISTS Student;
DROP TABLE IF EXISTS Department;
DROP TABLE IF EXISTS StudentDepartment;

CREATE TABLE StudentDepartment (
 student_id INT PRIMARY KEY,
 student_name VARCHAR(50),
 department_id INT,
 department_name VARCHAR(50),
 department_office VARCHAR(50)
);

INSERT INTO StudentDepartment VALUES
(111,'Arjun',301,'CSE','Block A'),
(112,'Sneha',301,'CSE','Block A'),
(113,'Rahul',302,'ECE','Block B'),
(114,'Kavya',303,'AIML','Block E');

CREATE TABLE Teaching (
 student_id INT,
 course_id INT,
 instructor_id INT,
 PRIMARY KEY (student_id, course_id)
);

INSERT INTO Teaching VALUES
(111,51,701),(112,51,701),(113,52,702),(111,53,703),(114,53,703);
