import { Slide } from "./types";

export const SAMPLE_RESPONSE: Slide[] = [
  {
    slide_number: 1,
    text: "Normalization reduces redundancy and improves data integrity.",
    status: "grounded",
  },
  {
    slide_number: 2,
    text: "1NF: atomic column values, unique rows, no repeating groups.",
    status: "grounded",
  },
  {
    slide_number: 3,
    text: "2NF: 1NF plus full functional dependency on the entire primary key.",
    status: "grounded",
  },
  {
    slide_number: 4,
    text: "3NF: 2NF plus no transitive dependencies between non-key attributes.",
    status: "grounded",
  },
  {
    slide_number: 5,
    text: "BCNF (3.5NF) is a stricter form of 3NF with active debate on teaching order.",
    status: "verify",
  },
];
