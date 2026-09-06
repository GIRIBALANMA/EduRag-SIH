import { SEED_CHUNKS } from "./seedDataset.js";
export { SEED_CHUNKS };

export const USER_PROFILE = {
  name: "Gokul",
  role: "CS Student",
  institution: "College of Engineering",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
};

export const INITIAL_COURSES = [
  {
    id: "cs101",
    courseId: "cs101.algorithms",
    unitId: "u2-algorithms",
    title: "Computer Science",
    code: "CS101",
    topic: "Algorithms & Data Structures",
    icon: "terminal",
    textbook: "Introduction to Computer Science",
    pdfPath: "textbooks/Introduction_to_Computer_Science.pdf",
    pagesIndexed: 428,
    chunkCount: 3842,
    status: "Indexed",
    lastIndexed: "2 hours ago",
    chapters: [
      { title: "Unit 1 — Introduction to Computing", startPage: 1, endPage: 40 },
      { title: "Unit 2 — Algorithms & Complexity", startPage: 41, endPage: 90 },
      { title: "Unit 3 — Data Structures (Arrays & Lists)", startPage: 91, endPage: 160 },
      { title: "Unit 4 — Operating Systems & Concurrency", startPage: 161, endPage: 230 }
    ],
    messages: [
      {
        id: "m-user-demo",
        sender: "user",
        timestamp: "10:14 AM",
        text: "What is binary search and what is its time complexity?"
      },
      {
        id: "m-ai-demo",
        sender: "assistant",
        timestamp: "10:14 AM",
        grounded: true,
        confidence: "high",
        model: "qwen2.5:3b",
        text: "Binary search is a searching technique that repeatedly divides a sorted search space into two halves. At each step, the middle element is compared with the target, allowing half of the remaining elements to be eliminated. [1]\n\nBecause the search space is divided by two at every step, the time complexity is O(log n). [2]",
        citations: [
          { id: 1, sourceId: "src-1", page: "47" },
          { id: 2, sourceId: "src-2", page: "48" }
        ]
      }
    ],
    sources: [
      {
        id: "src-1",
        citationNum: 1,
        page: "Page 47",
        book: "Introduction to Computer Science",
        chapter: "Chapter 3 — Divide & Conquer",
        author: "Academic Faculty Press",
        confidence: "high",
        verified: true,
        similarityScore: 0.94,
        excerpt: "Binary search repeatedly divides the search interval in half. If the value of the search key is less than the item in the middle of the interval, narrow the interval to the lower half. Otherwise, narrow it to the upper half.",
        fullText: "Binary search repeatedly divides the search interval in half. If the value of the search key is less than the item in the middle of the interval, narrow the interval to the lower half. Otherwise, narrow it to the upper half. Repeatedly check until the value is found or the interval is empty.",
        contextHeader: "Unit 2 — Algorithms > Chapter 3: Searching Algorithms > §3.2 Binary Search"
      },
      {
        id: "src-2",
        citationNum: 2,
        page: "Page 48",
        book: "Introduction to Computer Science",
        chapter: "Chapter 3 — Algorithmic Efficiency",
        author: "Academic Faculty Press",
        confidence: "high",
        verified: true,
        similarityScore: 0.91,
        excerpt: "Because the search space is halved at each step, the maximum number of comparisons required to find a target in an array of size n is ⌊log₂ n⌋ + 1, resulting in a logarithmic time complexity of O(log n).",
        fullText: "Worst-case analysis: Each comparison reduces the search space by half. For an array of length n, the loop runs at most ⌊log₂ n⌋ + 1 times. Hence, binary search exhibits logarithmic worst-case time complexity O(log n), making it vastly superior to linear search O(n) on large sorted datasets.",
        contextHeader: "Unit 2 — Algorithms > Chapter 3: Searching Algorithms > §3.3 Complexity Analysis"
      },
      {
        id: "src-3",
        citationNum: 3,
        page: "Page 52",
        book: "Introduction to Computer Science",
        chapter: "Chapter 3 — Linear vs Binary Comparison",
        author: "Academic Faculty Press",
        confidence: "partial",
        verified: true,
        similarityScore: 0.82,
        excerpt: "Binary search requires that the array or collection be pre-sorted. When elements are unordered, the cost of sorting O(n log n) must be considered prior to repeated searches.",
        fullText: "Pre-condition requirement: An essential prerequisite of binary search is that the underlying sequence is sorted in ascending or descending order. If the sequence is unsorted, linear search O(n) is employed unless multiple queries amortize the sorting overhead.",
        contextHeader: "Unit 2 — Algorithms > Chapter 3: Search Prerequisites"
      }
    ]
  },
  {
    id: "math201",
    courseId: "math201.discrete",
    unitId: "u1-discrete",
    title: "Discrete Mathematics",
    code: "MATH201",
    topic: "Graph Theory & Combinatorics",
    icon: "functions",
    textbook: "Discrete Mathematics and Its Applications",
    pdfPath: "textbooks/Discrete_Mathematics.pdf",
    pagesIndexed: 380,
    chunkCount: 2910,
    status: "Indexed",
    lastIndexed: "1 day ago",
    chapters: [
      { title: "Unit 1 — Propositional Logic", startPage: 1, endPage: 50 },
      { title: "Unit 2 — Set Theory and Relations", startPage: 51, endPage: 110 },
      { title: "Unit 3 — Graph Theory and Trees", startPage: 111, endPage: 190 }
    ],
    messages: [],
    sources: []
  },
  {
    id: "phy101",
    courseId: "phy101.mechanics",
    unitId: "u1-mechanics",
    title: "Applied Physics",
    code: "PHY101",
    topic: "Classical Mechanics & Thermodynamics",
    icon: "science",
    textbook: "Fundamentals of Physics",
    pdfPath: "textbooks/Physics_Fundamentals.pdf",
    pagesIndexed: 512,
    chunkCount: 4120,
    status: "Indexed",
    lastIndexed: "3 days ago",
    chapters: [
      { title: "Unit 1 — Kinematics and Dynamics", startPage: 1, endPage: 85 },
      { title: "Unit 2 — Work, Energy and Power", startPage: 86, endPage: 140 },
      { title: "Unit 3 — Thermodynamics", startPage: 141, endPage: 210 }
    ],
    messages: [],
    sources: []
  }
];
