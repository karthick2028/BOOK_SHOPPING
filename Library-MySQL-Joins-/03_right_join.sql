USE library_join_practice;
SELECT b.book_id, b.book_title, l.loan_id, l.loan_date
FROM BookLoans l
RIGHT JOIN Books b ON l.book_id = b.book_id;
