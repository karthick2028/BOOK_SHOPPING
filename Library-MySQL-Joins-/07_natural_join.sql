USE library_join_practice;
SELECT member_id, member_name, loan_id, loan_date
FROM Members
NATURAL JOIN BookLoans;
