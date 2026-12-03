USE library_join_practice;
SELECT m.member_id, m.member_name, l.loan_id, b.book_title
FROM Members m
INNER JOIN BookLoans l ON m.member_id = l.member_id
INNER JOIN Books b ON l.book_id = b.book_id;
