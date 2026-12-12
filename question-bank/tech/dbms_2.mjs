// Databases & SQL Concepts (dbms) - part 2: SQL semantics (joins, NULL logic, grouping, windows, CTEs, subqueries, set operations)
export default [
  // ---------- concepts ----------
  ['easy', 'Logical clause order', 'In the logical (conceptual) processing order of a SELECT statement, which clause is evaluated first?',
    ['FROM', 'SELECT', 'WHERE', 'ORDER BY'], 0, ['sql', 'execution-order']],
  ['easy', 'WHERE versus HAVING', 'What is the difference between WHERE and HAVING?',
    ['WHERE filters individual rows before grouping, and HAVING filters groups after aggregation', 'WHERE filters groups after aggregation, and HAVING filters rows before grouping', 'WHERE works only on text columns, and HAVING only on numeric columns', 'WHERE and HAVING are interchangeable in every query'], 0, ['sql', 'group-by']],
  ['medium', 'Alias in WHERE clause', 'In PostgreSQL, why does `SELECT price * 2 AS dbl FROM items WHERE dbl > 10` fail?',
    ['WHERE is evaluated before SELECT, so the alias does not exist yet', 'Aliases can be used only with the AS keyword in ORDER BY', 'The multiplication result has no data type', 'The column dbl must be created with ALTER TABLE first'], 0, ['sql', 'execution-order']],
  ['medium', 'Alias in ORDER BY', 'Which statement about using a SELECT-list alias in a query is correct for standard SQL and PostgreSQL?',
    ['An alias can be referenced in ORDER BY but not in WHERE', 'An alias can be referenced in WHERE but not in ORDER BY', 'An alias can be referenced in both WHERE and GROUP BY', 'An alias can be referenced only in the HAVING clause'], 0, ['sql', 'execution-order']],
  ['easy', 'Inner join meaning', 'What does an INNER JOIN between tables A and B return?',
    ['Only the combinations of rows that satisfy the join condition', 'All rows of A, whether or not they match B', 'All rows of both tables, with NULLs where there is no match', 'Rows of A that have no match in B'], 0, ['sql', 'joins']],
  ['easy', 'Left join meaning', 'What does `A LEFT JOIN B ON ...` return for a row of A that has no matching row in B?',
    ['The A row, with NULL in every B column', 'Nothing, because the row is filtered out', 'An error about the missing match', 'The A row, with 0 in every B column'], 0, ['sql', 'joins']],
  ['easy', 'UNION versus UNION ALL', 'How does UNION differ from UNION ALL?',
    ['UNION removes duplicate rows from the combined result, and UNION ALL keeps them', 'UNION keeps duplicate rows, and UNION ALL removes them', 'UNION needs the same column names, and UNION ALL does not', 'UNION sorts both inputs separately, and UNION ALL does not'], 0, ['sql', 'set-operations']],
  ['easy', 'COUNT star versus COUNT column', 'How does `COUNT(*)` differ from `COUNT(col)`?',
    ['COUNT(*) counts all rows, while COUNT(col) skips rows where col is NULL', 'COUNT(*) skips rows with any NULL, while COUNT(col) counts all rows', 'COUNT(*) counts distinct values, while COUNT(col) counts all values', 'There is no difference in any case'], 0, ['sql', 'aggregates', 'null']],
  ['easy', 'Equality test with NULL', 'Why does `SELECT * FROM users WHERE phone = NULL` return no rows even when some phones are missing?',
    ['Comparing anything with NULL using = yields unknown, so use IS NULL instead', 'NULL is stored as an empty string, so the comparison needs quotes', 'The = operator works only on numeric columns', 'The query returns rows only when ordered by phone'], 0, ['sql', 'null']],
  ['easy', 'Order without ORDER BY', 'A query has no ORDER BY clause. What does SQL guarantee about the order of the returned rows?',
    ['Nothing, the order is unspecified and may vary', 'Rows come back in primary key order', 'Rows come back in insertion order', 'Rows come back sorted by the first selected column'], 0, ['sql', 'ordering']],
  ['easy', 'Purpose of DISTINCT', 'What does `SELECT DISTINCT city FROM customers` do?',
    ['Returns each city value once, removing duplicate result rows', 'Returns only the first city found in the table', 'Returns the number of different cities', 'Rejects the query when duplicates exist'], 0, ['sql', 'distinct']],
  ['easy', 'Cross join size', 'Table A has 4 rows and table B has 5 rows. How many rows does `A CROSS JOIN B` return?',
    ['20', '9', '5', '4'], 0, ['sql', 'joins']],
  ['easy', 'DELETE versus TRUNCATE', 'Which statement about DELETE and TRUNCATE is correct in common relational databases?',
    ['DELETE can take a WHERE clause to remove some rows, while TRUNCATE removes all rows of the table', 'TRUNCATE can take a WHERE clause, while DELETE always removes all rows', 'DELETE removes the table definition, while TRUNCATE keeps it', 'Both can only be run by the table owner with a WHERE clause'], 0, ['sql', 'dml']],
  ['medium', 'Aggregate in WHERE', 'Why is `SELECT dept FROM emp WHERE AVG(salary) > 50 GROUP BY dept` invalid?',
    ['Aggregates are not allowed in WHERE because it runs before grouping, so HAVING is needed', 'AVG cannot be applied to a numeric column', 'GROUP BY must come before WHERE', 'dept cannot be selected when it is also grouped'], 0, ['sql', 'group-by', 'execution-order']],
  ['medium', 'Window function in WHERE', 'You want only rows where `ROW_NUMBER() OVER (...)` equals 1. Why can you not write that condition directly in WHERE?',
    ['Window functions are evaluated after WHERE, so filter in an outer query or CTE', 'ROW_NUMBER cannot be compared with integers', 'Window functions can be used only in ORDER BY', 'WHERE accepts only indexed columns'], 0, ['sql', 'window-functions', 'execution-order']],
  ['medium', 'Selected column must be grouped', 'In standard SQL, what must hold for a column in the SELECT list of a query that has GROUP BY?',
    ['It must be in the GROUP BY clause, inside an aggregate, or functionally dependent on the grouped columns', 'It must be a numeric column', 'It must be the first column of the table', 'It must have an index'], 0, ['sql', 'group-by']],
  ['hard', 'ALL over an empty subquery', 'What does the predicate `5 > ALL (SELECT x FROM t)` evaluate to when the subquery returns no rows?',
    ['TRUE', 'FALSE', 'NULL', 'It raises an error'], 0, ['sql', 'subqueries', 'null']],
  ['medium', 'Scalar subquery with several rows', 'In PostgreSQL, what happens when a scalar subquery such as `(SELECT id FROM users WHERE active)` returns more than one row?',
    ['The statement fails with an error about more than one row returned by a subquery', 'The first row is used and the others are ignored', 'The values are concatenated into a list', 'The statement returns NULL'], 0, ['sql', 'subqueries']],
  ['medium', 'Offset pagination cost', 'Why does `ORDER BY id LIMIT 20 OFFSET 1000000` get slower as the offset grows, and what is the usual remedy?',
    ['The database still reads and discards the skipped rows, so use keyset pagination such as `WHERE id > last_id`', 'LIMIT disables indexes, so remove the LIMIT clause', 'OFFSET locks the table, so run it at night', 'Large offsets are rejected, so use TOP instead'], 0, ['sql', 'pagination', 'performance']],
  ['medium', 'NATURAL JOIN risk', 'Why do many teams avoid NATURAL JOIN in application queries?',
    ['It joins on all identically named columns, so adding a column later can silently change results', 'It is not part of any SQL standard', 'It always produces a Cartesian product', 'It works only with primary key columns'], 0, ['sql', 'joins']],
  ['medium', 'UNION in recursive CTE', 'A recursive CTE walks a graph that may contain cycles. Which choice lets the recursion terminate by discarding already seen rows?',
    ['Combine the anchor and recursive parts with UNION instead of UNION ALL', 'Add DISTINCT to the outer SELECT only', 'Add ORDER BY inside the recursive part', 'Replace the CTE with a derived table'], 0, ['sql', 'cte', 'recursion']],
  ['medium', 'Three-valued logic results', 'Which of these expressions evaluates to NULL (unknown) under SQL three-valued logic?',
    ['NULL AND TRUE', 'NULL OR TRUE', 'NULL AND FALSE', 'NOT FALSE'], 0, ['sql', 'null']],
  ['medium', 'Join with duplicate keys', 'Table A has 2 rows with `id = 1` and table B has 3 rows with `id = 1`. How many rows does `A INNER JOIN B ON A.id = B.id` produce for id 1?',
    ['6', '5', '3', '2'], 0, ['sql', 'joins']],
  ['medium', 'Window function versus GROUP BY', 'What is the key difference between `SUM(x) OVER (PARTITION BY g)` and `SUM(x) ... GROUP BY g`?',
    ['The window form keeps every input row and attaches the sum, while GROUP BY collapses rows', 'The window form collapses rows and GROUP BY keeps them', 'The window form ignores NULL values and GROUP BY does not', 'The window form can only be used with ORDER BY'], 0, ['sql', 'window-functions', 'group-by']],
  ['easy', 'LIKE wildcards', 'In a SQL LIKE pattern, what do the wildcards `%` and `_` match?',
    ['`%` matches any sequence of characters and `_` matches exactly one character', '`%` matches exactly one character and `_` matches any sequence', '`%` matches digits only and `_` matches letters only', 'Both match exactly one character'], 0, ['sql', 'filtering']],
  ['easy', 'BETWEEN bounds', 'Does `x BETWEEN 1 AND 3` include the values 1 and 3?',
    ['Yes, both bounds are inclusive', 'No, both bounds are excluded', 'Only the lower bound is included', 'Only the upper bound is included'], 0, ['sql', 'filtering']],

  // ---------- NULL and aggregate behaviour (verified) ----------
  ['medium', 'NOT IN with NULL', 'What does this query return?',
    ['No rows', 'The rows 2 and 3', 'The row 1', 'All three rows'], 0, ['sql', 'null', 'subqueries'],
    `CREATE TABLE a(x INT);
CREATE TABLE b(y INT);
INSERT INTO a VALUES (1),(2),(3);
INSERT INTO b VALUES (1),(NULL);

SELECT x FROM a WHERE x NOT IN (SELECT y FROM b);`],
  ['medium', 'NOT EXISTS with NULL', 'What does this query return?',
    ['The rows 2 and 3', 'No rows', 'The row 1', 'All three rows'], 0, ['sql', 'null', 'subqueries'],
    `CREATE TABLE a(x INT);
CREATE TABLE b(y INT);
INSERT INTO a VALUES (1),(2),(3);
INSERT INTO b VALUES (1),(NULL);

SELECT x FROM a
WHERE NOT EXISTS (SELECT 1 FROM b WHERE b.y = a.x);`],
  ['easy', 'AVG ignores NULL', 'What does this query return?',
    ['15', '10', '30', 'NULL'], 0, ['sql', 'aggregates', 'null'],
    `CREATE TABLE s(v INT);
INSERT INTO s VALUES (10),(NULL),(20);

SELECT AVG(v) FROM s;`],
  ['medium', 'COUNT DISTINCT with NULL', 'What does this query return?',
    ['2', '3', '4', '1'], 0, ['sql', 'aggregates', 'null'],
    `CREATE TABLE s(v INT);
INSERT INTO s VALUES (7),(7),(NULL),(9),(NULL);

SELECT COUNT(DISTINCT v) FROM s;`],
  ['medium', 'DISTINCT treats NULLs together', 'How many rows does this query return?',
    ['2', '3', '1', '0'], 0, ['sql', 'null', 'distinct'],
    `CREATE TABLE s(v INT);
INSERT INTO s VALUES (NULL),(NULL),(1);

SELECT DISTINCT v FROM s;`],
  ['medium', 'GROUP BY with NULL keys', 'How many rows does this query return?',
    ['3', '4', '2', '5'], 0, ['sql', 'null', 'group-by'],
    `CREATE TABLE s(g TEXT);
INSERT INTO s VALUES ('a'),(NULL),('a'),(NULL),('b');

SELECT g, COUNT(*) FROM s GROUP BY g;`],
  ['hard', 'Aggregates over an empty set', 'What does this query return?',
    ['One row: 0 and NULL', 'No rows', 'One row: 0 and 0', 'One row: NULL and NULL'], 0, ['sql', 'aggregates', 'null'],
    `CREATE TABLE s(v INT);

SELECT COUNT(*), SUM(v) FROM s;`],
  ['hard', 'COALESCE picks first non-NULL', 'What does this query return?',
    ['3', 'NULL', '4', '0'], 0, ['sql', 'null'],
    `SELECT COALESCE(NULL, NULL, 3, 4);`],

  // ---------- joins (verified) ----------
  ['medium', 'Left join then WHERE on right side', 'How many rows does this query return?',
    ['1', '2', '3', '0'], 0, ['sql', 'joins', 'null'],
    `CREATE TABLE c(id INT, name TEXT);
CREATE TABLE o(id INT, cid INT, amt INT);
INSERT INTO c VALUES (1,'Ann'),(2,'Bob');
INSERT INTO o VALUES (1,1,50),(2,1,5);

SELECT c.name, o.amt
FROM c LEFT JOIN o ON o.cid = c.id
WHERE o.amt > 10;`],
  ['hard', 'Left join condition in ON', 'How many rows does this query return?',
    ['2', '1', '3', '4'], 0, ['sql', 'joins', 'null'],
    `CREATE TABLE c(id INT, name TEXT);
CREATE TABLE o(id INT, cid INT, amt INT);
INSERT INTO c VALUES (1,'Ann'),(2,'Bob');
INSERT INTO o VALUES (1,1,50),(2,1,5);

SELECT c.name, o.amt
FROM c LEFT JOIN o
  ON o.cid = c.id AND o.amt > 10;`],
  ['medium', 'COUNT column on left join', 'For Ann (2 orders) and Bob (0 orders), what does this query return for Bob?',
    ['Bob with 0', 'Bob with 1', 'Bob with NULL', 'Bob is not returned'], 0, ['sql', 'joins', 'aggregates'],
    `CREATE TABLE c(id INT, name TEXT);
CREATE TABLE o(id INT, cid INT);
INSERT INTO c VALUES (1,'Ann'),(2,'Bob');
INSERT INTO o VALUES (1,1),(2,1);

SELECT c.name, COUNT(o.id) AS n
FROM c LEFT JOIN o ON o.cid = c.id
GROUP BY c.name;`],
  ['hard', 'COUNT star on left join', 'Ann has two orders and Bob has none. The query below uses `COUNT(*)`. What does it return for Bob?',
    ['Bob with 1', 'Bob with 0', 'Bob with NULL', 'Bob is not returned'], 0, ['sql', 'joins', 'aggregates'],
    `CREATE TABLE c(id INT, name TEXT);
CREATE TABLE o(id INT, cid INT);
INSERT INTO c VALUES (1,'Ann'),(2,'Bob');
INSERT INTO o VALUES (1,1),(2,1);

SELECT c.name, COUNT(*) AS n
FROM c LEFT JOIN o ON o.cid = c.id
GROUP BY c.name;`],
  ['medium', 'Anti join with LEFT JOIN', 'Which customers does this query return?',
    ['Bob only', 'Ann only', 'Ann and Bob', 'No customers'], 0, ['sql', 'joins'],
    `CREATE TABLE c(id INT, name TEXT);
CREATE TABLE o(id INT, cid INT);
INSERT INTO c VALUES (1,'Ann'),(2,'Bob');
INSERT INTO o VALUES (1,1),(2,1);

SELECT c.name
FROM c LEFT JOIN o ON o.cid = c.id
WHERE o.id IS NULL;`],
  ['hard', 'Join fan-out inflates SUM', 'Order 1 has amount 100 and two items. What does this query return?',
    ['200', '100', '2', '300'], 0, ['sql', 'joins', 'aggregates'],
    `CREATE TABLE ord(id INT, amount INT);
CREATE TABLE item(id INT, order_id INT);
INSERT INTO ord VALUES (1,100);
INSERT INTO item VALUES (1,1),(2,1);

SELECT SUM(ord.amount)
FROM ord JOIN item ON item.order_id = ord.id;`],
  ['medium', 'Self join for hierarchy', 'What does this query return?',
    ['Bo has boss Al, and Cy has boss Bo', 'Al has boss Bo, and Bo has boss Cy', 'Only Al with boss NULL', 'Al, Bo and Cy, each with boss NULL'], 0, ['sql', 'joins'],
    `CREATE TABLE emp(id INT, name TEXT, boss_id INT);
INSERT INTO emp VALUES (1,'Al',NULL),(2,'Bo',1),(3,'Cy',2);

SELECT e.name, b.name AS boss
FROM emp e JOIN emp b ON e.boss_id = b.id
ORDER BY e.id;`],
  ['hard', 'Full outer join row count', 'How many rows does this query return?',
    ['4', '2', '3', '5'], 0, ['sql', 'joins'],
    `CREATE TABLE a(k INT);
CREATE TABLE b(k INT);
INSERT INTO a VALUES (1),(2),(3);
INSERT INTO b VALUES (2),(3),(4);

SELECT a.k, b.k FROM a FULL OUTER JOIN b ON a.k = b.k;`],

  // ---------- group by / having / case (verified) ----------
  ['medium', 'HAVING on average', 'Which department values does this query return?',
    ['B only', 'A only', 'A and B', 'No rows'], 0, ['sql', 'group-by', 'aggregates'],
    `CREATE TABLE emp(dept TEXT, sal INT);
INSERT INTO emp VALUES ('A',40),('A',50),('B',60),('B',80);

SELECT dept FROM emp
GROUP BY dept
HAVING AVG(sal) > 55;`],
  ['medium', 'Find duplicates with HAVING', 'Which email does this query return?',
    ['a@x.com', 'b@x.com', 'a@x.com and b@x.com', 'No rows'], 0, ['sql', 'group-by'],
    `CREATE TABLE u(id INT, email TEXT);
INSERT INTO u VALUES (1,'a@x.com'),(2,'b@x.com'),(3,'a@x.com');

SELECT email FROM u
GROUP BY email
HAVING COUNT(*) > 1;`],
  ['hard', 'Conditional aggregation', 'What does this query return?',
    ['2 and 1', '1 and 2', '3 and 3', '2 and 2'], 0, ['sql', 'aggregates', 'case'],
    `CREATE TABLE t(status TEXT);
INSERT INTO t VALUES ('ok'),('ok'),('bad');

SELECT SUM(CASE WHEN status = 'ok' THEN 1 ELSE 0 END) AS good,
       SUM(CASE WHEN status = 'bad' THEN 1 ELSE 0 END) AS failed
FROM t;`],
  ['medium', 'Between WHERE and HAVING', 'What does this query return?',
    ['A with 2', 'A with 3', 'A with 2 and B with 1', 'No rows'], 1, ['sql', 'group-by', 'execution-order'],
    `CREATE TABLE t(g TEXT, v INT);
INSERT INTO t VALUES ('A',1),('A',5),('A',9),('B',1),('B',2);

SELECT g, COUNT(*) FROM t
WHERE v > 3 OR v = 1
GROUP BY g
HAVING COUNT(*) > 2;`],

  // ---------- window functions (verified) ----------
  ['medium', 'RANK with ties', 'Scores are 90, 90 and 80. What `r` does the 80 row get?',
    ['3', '2', '1', '4'], 0, ['sql', 'window-functions'],
    `CREATE TABLE s(n TEXT, sc INT);
INSERT INTO s VALUES ('a',90),('b',90),('c',80);

SELECT n, RANK() OVER (ORDER BY sc DESC) AS r FROM s;`],
  ['medium', 'DENSE_RANK with ties', 'Scores are 90, 90 and 80. What `r` does the 80 row get here?',
    ['2', '3', '1', '4'], 0, ['sql', 'window-functions'],
    `CREATE TABLE s(n TEXT, sc INT);
INSERT INTO s VALUES ('a',90),('b',90),('c',80);

SELECT n, DENSE_RANK() OVER (ORDER BY sc DESC) AS r FROM s;`],
  ['hard', 'Running total with ties', 'Values 10, 20, 20, 30 are summed with the default window frame. What does the running total show for the two rows with 20?',
    ['50 and 50', '30 and 50', '40 and 40', '20 and 40'], 0, ['sql', 'window-functions'],
    `CREATE TABLE s(v INT);
INSERT INTO s VALUES (10),(20),(20),(30);

SELECT v, SUM(v) OVER (ORDER BY v) AS run
FROM s ORDER BY v;`],
  ['hard', 'Running total with ROWS frame', 'What is the running total of the final row (value 30) in this query?',
    ['80', '30', '50', '70'], 0, ['sql', 'window-functions'],
    `CREATE TABLE s(v INT);
INSERT INTO s VALUES (10),(20),(20),(30);

SELECT v,
       SUM(v) OVER (ORDER BY v
                    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS run
FROM s ORDER BY v;`],
  ['medium', 'LAG on first row', 'What does the first row (day 1) return for `diff`?',
    ['NULL', '0', '5', 'An error'], 0, ['sql', 'window-functions', 'null'],
    `CREATE TABLE p(d INT, price INT);
INSERT INTO p VALUES (1,5),(2,8),(3,6);

SELECT d, price - LAG(price) OVER (ORDER BY d) AS diff
FROM p ORDER BY d;`],
  ['hard', 'Top row per group', 'Which rows does this query return?',
    ['(A, 30) and (B, 20)', '(A, 10) and (B, 20)', '(A, 30) and (B, 5)', '(A, 20) and (B, 20)'], 0, ['sql', 'window-functions', 'cte'],
    `CREATE TABLE t(g TEXT, v INT);
INSERT INTO t VALUES ('A',10),('A',30),('A',20),('B',5),('B',20);

WITH r AS (
  SELECT g, v,
         ROW_NUMBER() OVER (PARTITION BY g ORDER BY v DESC) AS rn
  FROM t)
SELECT g, v FROM r WHERE rn = 1 ORDER BY g;`],
  ['hard', 'Moving average frame', 'Values 10, 20, 60 are ordered by day. What does the moving average of the last row return?',
    ['40', '30', '20', '60'], 0, ['sql', 'window-functions'],
    `CREATE TABLE s(d INT, v INT);
INSERT INTO s VALUES (1,10),(2,20),(3,60);

SELECT d,
       AVG(v) OVER (ORDER BY d ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING) AS ma
FROM s ORDER BY d;`],

  // ---------- CTE and recursion (verified) ----------
  ['medium', 'Recursive CTE sum', 'What does this query return?',
    ['15', '10', '5', '21'], 0, ['sql', 'cte', 'recursion'],
    `WITH RECURSIVE n(i) AS (
  SELECT 1
  UNION ALL
  SELECT i + 1 FROM n WHERE i < 5
)
SELECT SUM(i) FROM n;`],
  ['hard', 'Recursive CTE hierarchy depth', 'What does this query return as the maximum depth?',
    ['3', '2', '4', '1'], 0, ['sql', 'cte', 'recursion'],
    `CREATE TABLE emp(id INT, boss_id INT);
INSERT INTO emp VALUES (1,NULL),(2,1),(3,2),(4,1);

WITH RECURSIVE t(id, depth) AS (
  SELECT id, 1 FROM emp WHERE boss_id IS NULL
  UNION ALL
  SELECT e.id, t.depth + 1 FROM emp e JOIN t ON e.boss_id = t.id
)
SELECT MAX(depth) FROM t;`],

  // ---------- subqueries (verified) ----------
  ['medium', 'Correlated subquery', 'Which employees does this query return?',
    ['Bo only', 'Al only', 'Al and Bo', 'Cy only'], 0, ['sql', 'subqueries'],
    `CREATE TABLE e(name TEXT, dept TEXT, sal INT);
INSERT INTO e VALUES ('Al','X',10),('Bo','X',30),('Cy','Y',20);

SELECT name FROM e a
WHERE sal > (SELECT AVG(sal) FROM e b WHERE b.dept = a.dept);`],
  ['medium', 'IN versus NOT IN subquery', 'What does this query return?',
    ['1 and 3', '2 only', '1, 2 and 3', 'No rows'], 0, ['sql', 'subqueries'],
    `CREATE TABLE a(x INT);
CREATE TABLE b(y INT);
INSERT INTO a VALUES (1),(2),(3);
INSERT INTO b VALUES (2),(4);

SELECT x FROM a WHERE x NOT IN (SELECT y FROM b) ORDER BY x;`],

  // ---------- set operations (verified) ----------
  ['medium', 'UNION result size', 'How many rows does this query return?',
    ['4', '7', '3', '5'], 0, ['sql', 'set-operations'],
    `CREATE TABLE a(x INT);
CREATE TABLE b(x INT);
INSERT INTO a VALUES (1),(2),(2),(3);
INSERT INTO b VALUES (2),(3),(4);

SELECT x FROM a UNION SELECT x FROM b;`],
  ['medium', 'UNION ALL result size', 'How many rows does this query return?',
    ['7', '4', '3', '5'], 0, ['sql', 'set-operations'],
    `CREATE TABLE a(x INT);
CREATE TABLE b(x INT);
INSERT INTO a VALUES (1),(2),(2),(3);
INSERT INTO b VALUES (2),(3),(4);

SELECT x FROM a UNION ALL SELECT x FROM b;`],
  ['medium', 'INTERSECT result', 'What does this query return?',
    ['2 and 3, one row each', '2, 2 and 3', '1 and 4', '1, 2, 2, 3, 4'], 0, ['sql', 'set-operations'],
    `CREATE TABLE a(x INT);
CREATE TABLE b(x INT);
INSERT INTO a VALUES (1),(2),(2),(3);
INSERT INTO b VALUES (2),(3),(4);

SELECT x FROM a INTERSECT SELECT x FROM b ORDER BY x;`],
  ['medium', 'EXCEPT result', 'What does this query return?',
    ['1', '1 and 4', '2 and 3', '4'], 0, ['sql', 'set-operations'],
    `CREATE TABLE a(x INT);
CREATE TABLE b(x INT);
INSERT INTO a VALUES (1),(2),(2),(3);
INSERT INTO b VALUES (2),(3),(4);

SELECT x FROM a EXCEPT SELECT x FROM b;`],

  // ---------- ordering ----------
  ['easy', 'ORDER BY with LIMIT OFFSET', 'What does this query return?',
    ['20 and 30', '10 and 20', '30 and 40', '40 and 30'], 0, ['sql', 'ordering', 'pagination'],
    `CREATE TABLE s(v INT);
INSERT INTO s VALUES (40),(10),(30),(20);

SELECT v FROM s ORDER BY v LIMIT 2 OFFSET 1;`],
  ['easy', 'Arithmetic with NULL', 'What does `SELECT 5 + NULL` return?',
    ['NULL', '5', '0', 'An error'], 0, ['sql', 'null']],
  ['hard', 'SUM over an empty set', 'What does `SELECT SUM(v) FROM s WHERE 1 = 0` return in standard SQL?',
    ['A single row containing NULL', 'A single row containing 0', 'No rows', 'An error about an empty set'], 0, ['sql', 'aggregates', 'null']],
];
