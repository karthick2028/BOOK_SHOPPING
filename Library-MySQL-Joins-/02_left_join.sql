USE library_join_practice;
SELECT m.member_id, m.member_name, l.loan_id, l.loan_date
FROM Members m
LEFT JOIN BookLoans l ON m.member_id = l.member_id;
