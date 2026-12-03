USE library_join_practice;
SELECT m.member_name, b.book_title
FROM Members m
CROSS JOIN Books b;
