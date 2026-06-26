export const SAMPLE_NOTE = `Topic: Database Normalization

Normalization is the process of organizing data in a database to reduce redundancy
and improve data integrity.

1NF (First Normal Form): Each table column holds atomic (indivisible) values, and
each row is unique. No repeating groups.

2NF (Second Normal Form): Table is in 1NF, and every non-key attribute is fully
functionally dependent on the entire primary key (removes partial dependency).

3NF (Third Normal Form): Table is in 2NF, and there are no transitive
dependencies — non-key attributes depend only on the primary key.

BCNF is sometimes called 3.5NF and is a stricter version of 3NF, though some
textbooks debate whether it should be taught before or after 4NF.`;
