CREATE DATABASE IF NOT EXISTS library_join_practice;
USE library_join_practice;

DROP TABLE IF EXISTS BookLoans;
DROP TABLE IF EXISTS Books;
DROP TABLE IF EXISTS Members;
DROP TABLE IF EXISTS Staff;

CREATE TABLE Members (
    member_id INT PRIMARY KEY,
    member_name VARCHAR(100),
    city VARCHAR(60)
);

CREATE TABLE Books (
    book_id INT PRIMARY KEY,
    book_title VARCHAR(150),
    genre VARCHAR(60)
);

CREATE TABLE BookLoans (
    loan_id INT PRIMARY KEY,
    member_id INT,
    book_id INT,
    loan_date DATE,
    FOREIGN KEY (member_id) REFERENCES Members(member_id),
    FOREIGN KEY (book_id) REFERENCES Books(book_id)
);

CREATE TABLE Staff (
    staff_id INT PRIMARY KEY,
    staff_name VARCHAR(100),
    supervisor_id INT
);

INSERT INTO Members VALUES
(1, 'Asha Kumar', 'Chennai'),
(2, 'Rahul Das', 'Coimbatore'),
(3, 'Meena Roy', 'Madurai'),
(4, 'John Paul', 'Salem');

INSERT INTO Books VALUES
(101, 'The Silent River', 'Fiction'),
(102, 'SQL Made Simple', 'Technology'),
(103, 'Space Explorers', 'Science'),
(104, 'Green Gardens', 'Nature');

INSERT INTO BookLoans VALUES
(1001, 1, 102, '2026-11-20'),
(1002, 2, 101, '2026-11-22'),
(1003, 1, 103, '2026-11-25'),
(1004, 3, 104, '2026-11-26');

INSERT INTO Staff VALUES
(1, 'Naveen', NULL),
(2, 'Priya', 1),
(3, 'Karthik', 1),
(4, 'Divya', 2);
