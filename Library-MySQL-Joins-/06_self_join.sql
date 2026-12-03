USE library_join_practice;
SELECT s.staff_name AS staff_member, p.staff_name AS supervisor
FROM Staff s
LEFT JOIN Staff p ON s.supervisor_id = p.staff_id;
