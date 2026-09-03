// EduRAG Seed Dataset for UI & RAG Retrieval Testing
// Real Class 12 Tamil Nadu State Board Curriculum Chunks (Unit 1: Problem Solving & Algorithmic Strategies)

export const SEED_CHUNKS = [
  {
    id: "cs_u1_l1_c001",
    courseId: "tnboard.class12.cs",
    unitId: "tnboard.class12.cs.reema_ed2.u1",
    subject: "Computer Science (Class 12)",
    textbook_source: "Computer Science 12th Std — Govt. of Tamil Nadu",
    chapter: "Unit 1: Problem Solving Techniques",
    lesson: "Lesson 1: Function",
    section: "1.1 Subroutines and Functions",
    content_type: "definition",
    page_start: 7,
    page_end: 8,
    difficulty_level: "basic",
    keywords: ["subroutine", "function", "algorithm", "reusability", "modular"],
    learning_objective: "Understand the definition and purpose of subroutines and functions in programming.",
    summary: "Subroutines are basic building blocks of computer programs used to perform repetitive tasks, known as functions in programming languages.",
    generated_questions: [
      { question: "What are subroutines?", answer: "Subroutines are the basic building blocks of computer programs used to perform a particular task repeatedly." },
      { question: "What are subroutines called in modern programming languages?", answer: "In programming languages, subroutines are known as Functions." }
    ],
    context_header: "Computer Science (Class 12) > Unit 1 > Lesson 1: Function > 1.1 Subroutines and Functions",
    full_path_display: "TN Board > Class 12 > Computer Science > Unit 1 > Lesson 1 > 1.1 Subroutines and Functions",
    text: "Subroutines are the basic building blocks of computer programs. Subroutines are small sections of code that are used to perform a particular task that can be used repeatedly. In programming languages, these subroutines are called as Functions. The duration of computation time must be independent of the programming language, compiler, and computer used.",
    extraction: { method: "pdfplumber", confidence_score: 0.96, review_status: "reviewed" },
    verified: true,
    version: 2
  },
  {
    id: "cs_u1_l1_c002",
    courseId: "tnboard.class12.cs",
    unitId: "tnboard.class12.cs.reema_ed2.u1",
    subject: "Computer Science (Class 12)",
    textbook_source: "Computer Science 12th Std — Govt. of Tamil Nadu",
    chapter: "Unit 1: Problem Solving Techniques",
    lesson: "Lesson 1: Function",
    section: "1.2 Parameters and Arguments",
    content_type: "definition",
    page_start: 9,
    page_end: 10,
    difficulty_level: "intermediate",
    keywords: ["parameters", "arguments", "function definition", "function call"],
    learning_objective: "Distinguish between parameters and arguments in function definitions and calls.",
    summary: "Parameters are the variables in a function definition, whereas arguments are the actual values passed into the function when called.",
    generated_questions: [
      { question: "What is the difference between parameters and arguments?", answer: "Parameters are the variables in a function definition, while arguments are the values sent to the function when invoked." }
    ],
    context_header: "Computer Science (Class 12) > Unit 1 > Lesson 1: Function > 1.2 Parameters and Arguments",
    full_path_display: "TN Board > Class 12 > Computer Science > Unit 1 > Lesson 1 > 1.2 Parameters and Arguments",
    text: "Parameters are the variables in a function definition and arguments are the values which are passed to a function definition. Parameters are also known as formal parameters. Arguments are also known as actual parameters. When a function is called, the arguments are evaluated and their values are copied into the corresponding parameters.",
    extraction: { method: "pdfplumber", confidence_score: 0.98, review_status: "reviewed" },
    verified: true,
    version: 2
  },
  {
    id: "cs_u1_l1_c003",
    courseId: "tnboard.class12.cs",
    unitId: "tnboard.class12.cs.reema_ed2.u1",
    subject: "Computer Science (Class 12)",
    textbook_source: "Computer Science 12th Std — Govt. of Tamil Nadu",
    chapter: "Unit 1: Problem Solving Techniques",
    lesson: "Lesson 1: Function",
    section: "1.3 Interface vs Implementation",
    content_type: "comparison",
    page_start: 11,
    page_end: 11,
    difficulty_level: "intermediate",
    keywords: ["interface", "implementation", "abstraction", "contract"],
    learning_objective: "Compare and contrast interface and implementation in software design.",
    summary: "An interface defines what an object or function can do without showing how it does it; the implementation provides the actual working code.",
    generated_questions: [
      { question: "What is an interface?", answer: "An interface is a set of action declarations that an object can do without revealing how it works." },
      { question: "What is an implementation?", answer: "Implementation carries out the actual operations and mechanics specified by the interface." }
    ],
    context_header: "Computer Science (Class 12) > Unit 1 > Lesson 1: Function > 1.3 Interface vs Implementation",
    full_path_display: "TN Board > Class 12 > Computer Science > Unit 1 > Lesson 1 > 1.3 Interface vs Implementation",
    text: "An Interface is a set of action that an object can do. It only specifies what the function or object can do, not how it does it. Implementation carries out the instructions specified in the interface. The interface describes the contract and public behavior, whereas the implementation hides the internal mechanics.",
    extraction: { method: "pdfplumber", confidence_score: 0.94, review_status: "reviewed" },
    verified: true,
    version: 2
  },
  {
    id: "cs_u1_l1_c004",
    courseId: "tnboard.class12.cs",
    unitId: "tnboard.class12.cs.reema_ed2.u1",
    subject: "Computer Science (Class 12)",
    textbook_source: "Computer Science 12th Std — Govt. of Tamil Nadu",
    chapter: "Unit 1: Problem Solving Techniques",
    lesson: "Lesson 1: Function",
    section: "1.4 Pure and Impure Functions",
    content_type: "definition",
    page_start: 12,
    page_end: 13,
    difficulty_level: "advanced",
    keywords: ["pure function", "impure function", "side-effects", "referential transparency"],
    learning_objective: "Define pure functions and identify side effects in impure functions.",
    summary: "Pure functions always yield the exact same output for the same arguments without modifying external state or producing side-effects.",
    generated_questions: [
      { question: "What is a pure function?", answer: "A pure function is a function that gives the exact same result when called with the same arguments and has no side effects." },
      { question: "What causes a function to be impure?", answer: "A function is impure if it modifies external state, writes to disk, or returns different results based on global variables or system time." }
    ],
    context_header: "Computer Science (Class 12) > Unit 1 > Lesson 1: Function > 1.4 Pure and Impure Functions",
    full_path_display: "TN Board > Class 12 > Computer Science > Unit 1 > Lesson 1 > 1.4 Pure and Impure Functions",
    text: "Pure functions are functions which produce the same result for the same arguments passed. The return value only depends on its arguments. Pure functions do not cause any side-effects, meaning they do not alter any external variable, data structure, or I/O state. An impure function may produce different output for the same arguments or alter variables outside its scope.",
    extraction: { method: "pdfplumber", confidence_score: 0.99, review_status: "reviewed" },
    verified: true,
    version: 2
  },
  {
    id: "cs_u1_l2_c001",
    courseId: "tnboard.class12.cs",
    unitId: "tnboard.class12.cs.reema_ed2.u1",
    subject: "Computer Science (Class 12)",
    textbook_source: "Computer Science 12th Std — Govt. of Tamil Nadu",
    chapter: "Unit 1: Problem Solving Techniques",
    lesson: "Lesson 2: Data Abstraction",
    section: "2.1 Abstract Data Types (ADT)",
    content_type: "definition",
    page_start: 17,
    page_end: 18,
    difficulty_level: "intermediate",
    keywords: ["data abstraction", "abstract data type", "adt", "constructor", "selector"],
    learning_objective: "Understand Abstract Data Types and how constructors and selectors form the abstraction barrier.",
    summary: "Data abstraction hides low-level details. Abstract Data Types define data and operations mathematically, implemented using constructors and selectors.",
    generated_questions: [
      { question: "What is an Abstract Data Type (ADT)?", answer: "An ADT is a type for objects whose behavior is defined by a set of values and a set of operations without specifying the implementation." }
    ],
    context_header: "Computer Science (Class 12) > Unit 1 > Lesson 2: Data Abstraction > 2.1 Abstract Data Types",
    full_path_display: "TN Board > Class 12 > Computer Science > Unit 1 > Lesson 2 > 2.1 Abstract Data Types",
    text: "Data abstraction is a powerful concept in computer science that allows programmers to treat code as objects. Programmers need not worry about how code is implemented; they have to just know what it does. Abstract Data Type (ADT) is a type for objects whose behavior is defined by a set of values and operations. Constructors create the data type, while selectors extract information from it.",
    extraction: { method: "pdfplumber", confidence_score: 0.95, review_status: "reviewed" },
    verified: true,
    version: 2
  },
  {
    id: "cs_u1_l4_c001",
    courseId: "tnboard.class12.cs",
    unitId: "tnboard.class12.cs.reema_ed2.u1",
    subject: "Computer Science (Class 12)",
    textbook_source: "Computer Science 12th Std — Govt. of Tamil Nadu",
    chapter: "Unit 1: Problem Solving Techniques",
    lesson: "Lesson 4: Algorithmic Strategies",
    section: "4.2 Characteristics of an Algorithm",
    content_type: "definition",
    page_start: 31,
    page_end: 31,
    difficulty_level: "basic",
    keywords: ["algorithm", "finiteness", "definiteness", "correctness", "input", "output", "effectiveness"],
    learning_objective: "State and describe the fundamental characteristics that every algorithm must satisfy.",
    summary: "Algorithms must satisfy input, output, finiteness (terminate after finite steps), definiteness (unambiguous), and correctness.",
    generated_questions: [
      { question: "What are the characteristics of an algorithm?", answer: "The characteristics of an algorithm include input, output, finiteness, definiteness, correctness, and effectiveness." },
      { question: "Which characteristic guarantees that an algorithm terminates?", answer: "Finiteness guarantees an algorithm must terminate after a finite number of steps." }
    ],
    context_header: "Computer Science (Class 12) > Unit 1 > Lesson 4: Algorithmic Strategies > 4.2 Characteristics of an Algorithm",
    full_path_display: "TN Board > Class 12 > Computer Science > Unit 1 > Lesson 4 > 4.2 Characteristics of an Algorithm",
    text: "An algorithm is a finite set of instructions to accomplish a particular task. An algorithm must possess the following properties:\n1. Input: Zero or more quantities supplied externally.\n2. Output: At least one result is produced.\n3. Finiteness: Algorithm must terminate after a finite number of steps.\n4. Definiteness: All operations must be clearly and unambiguously defined.\n5. Correctness: The algorithm must be free from errors and produce correct output for all valid inputs.",
    extraction: { method: "pdfplumber", confidence_score: 0.97, review_status: "reviewed" },
    verified: true,
    version: 2
  },
  {
    id: "cs_u1_l4_c002",
    courseId: "tnboard.class12.cs",
    unitId: "tnboard.class12.cs.reema_ed2.u1",
    subject: "Computer Science (Class 12)",
    textbook_source: "Computer Science 12th Std — Govt. of Tamil Nadu",
    chapter: "Unit 1: Problem Solving Techniques",
    lesson: "Lesson 4: Algorithmic Strategies",
    section: "4.3 Big-O Notation and Time Complexity",
    content_type: "definition",
    page_start: 32,
    page_end: 33,
    difficulty_level: "intermediate",
    keywords: ["big-o", "asymptotic notation", "time complexity", "worst case", "upper bound", "o(n)"],
    learning_objective: "Define asymptotic Big-O notation and understand its role in measuring algorithm complexity.",
    summary: "Big-O notation, denoted as O(n), describes the upper bound of an algorithm's running time in the worst-case scenario.",
    generated_questions: [
      { question: "What is Big-O notation?", answer: "Big-O notation, denoted as O(n), represents the upper bound of an algorithm's running time in the worst-case scenario." }
    ],
    context_header: "Computer Science (Class 12) > Unit 1 > Lesson 4: Algorithmic Strategies > 4.3 Big-O Notation",
    full_path_display: "TN Board > Class 12 > Computer Science > Unit 1 > Lesson 4 > 4.3 Big-O Notation",
    text: "Time complexity of an algorithm quantifies the amount of time taken by an algorithm to run as a function of the length of the input. Big-O notation, denoted as O(n), is used to describe the upper bound of an algorithm's running time. It represents the worst-case scenario for an algorithm's execution time.",
    extraction: { method: "pdfplumber", confidence_score: 0.96, review_status: "reviewed" },
    verified: true,
    version: 2
  },
  {
    id: "cs_u1_l4_c003",
    courseId: "tnboard.class12.cs",
    unitId: "tnboard.class12.cs.reema_ed2.u1",
    subject: "Computer Science (Class 12)",
    textbook_source: "Computer Science 12th Std — Govt. of Tamil Nadu",
    chapter: "Unit 1: Problem Solving Techniques",
    lesson: "Lesson 4: Algorithmic Strategies",
    section: "4.4 Linear Search Algorithm",
    content_type: "explanation",
    page_start: 34,
    page_end: 35,
    difficulty_level: "basic",
    keywords: ["linear search", "sequential search", "time complexity", "o(n)"],
    learning_objective: "Explain how linear search traverses items sequentially and derive its time complexity.",
    summary: "Linear search checks every element in a list sequentially from beginning to end until the target is found. Its worst-case time complexity is O(n).",
    generated_questions: [
      { question: "What is linear search?", answer: "Linear search is a sequential method for finding a target value within a list by checking each element one by one until a match is found." },
      { question: "What is the worst-case time complexity of linear search?", answer: "The worst-case time complexity of linear search is O(n)." }
    ],
    context_header: "Computer Science (Class 12) > Unit 1 > Lesson 4: Algorithmic Strategies > 4.4 Linear Search",
    full_path_display: "TN Board > Class 12 > Computer Science > Unit 1 > Lesson 4 > 4.4 Linear Search",
    text: "Linear search, also called sequential search, is a method for finding a target value within a list. It sequentially checks each element of the list until a match is found or until all the elements have been searched. In the worst case, the key element is at the end or not present at all. Therefore, the worst-case time complexity of Linear Search is O(n).",
    extraction: { method: "pdfplumber", confidence_score: 0.98, review_status: "reviewed" },
    verified: true,
    version: 2
  },
  {
    id: "cs_u1_l4_c004",
    courseId: "tnboard.class12.cs",
    unitId: "tnboard.class12.cs.reema_ed2.u1",
    subject: "Computer Science (Class 12)",
    textbook_source: "Computer Science 12th Std — Govt. of Tamil Nadu",
    chapter: "Unit 1: Problem Solving Techniques",
    lesson: "Lesson 4: Algorithmic Strategies",
    section: "4.5 Binary Search Algorithm",
    content_type: "explanation",
    page_start: 36,
    page_end: 37,
    difficulty_level: "intermediate",
    keywords: ["binary search", "sorted array", "divide and conquer", "logarithmic", "o(log n)"],
    learning_objective: "Describe binary search on sorted lists and derive its logarithmic time complexity O(log n).",
    summary: "Binary search repeatedly divides a sorted search interval in half. Its worst-case running time complexity is O(log n).",
    generated_questions: [
      { question: "What is binary search?", answer: "Binary search is a fast search algorithm with time complexity of O(log n) that finds the position of a target value within a sorted array." },
      { question: "What precondition is required for binary search?", answer: "The list of elements must be already sorted in ascending or descending order." },
      { question: "What is the time complexity of binary search?", answer: "The worst-case time complexity of binary search is O(log n)." }
    ],
    context_header: "Computer Science (Class 12) > Unit 1 > Lesson 4: Algorithmic Strategies > 4.5 Binary Search",
    full_path_display: "TN Board > Class 12 > Computer Science > Unit 1 > Lesson 4 > 4.5 Binary Search",
    text: "Binary search, also known as half-interval search, finds the position of a target value within a sorted array. Binary search compares the target value to the middle element of the array. If they are not equal, the half in which the target cannot lie is eliminated and the search continues on the remaining half. The time complexity of binary search is O(log n).",
    extraction: { method: "pdfplumber", confidence_score: 0.98, review_status: "reviewed" },
    verified: true,
    version: 2
  },
  {
    id: "cs_u1_l4_c005",
    courseId: "tnboard.class12.cs",
    unitId: "tnboard.class12.cs.reema_ed2.u1",
    subject: "Computer Science (Class 12)",
    textbook_source: "Computer Science 12th Std — Govt. of Tamil Nadu",
    chapter: "Unit 1: Problem Solving Techniques",
    lesson: "Lesson 4: Algorithmic Strategies",
    section: "4.6 Bubble Sort Algorithm",
    content_type: "procedure",
    page_start: 38,
    page_end: 39,
    difficulty_level: "intermediate",
    keywords: ["bubble sort", "adjacent swap", "sorting", "o(n^2)", "time complexity"],
    learning_objective: "Explain the procedure of bubble sort and its quadratic running time.",
    summary: "Bubble sort repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. Worst-case time complexity is O(n^2).",
    generated_questions: [
      { question: "What is bubble sort?", answer: "Bubble sort is a simple sorting algorithm that repeatedly steps through the list, compares adjacent pairs, and swaps them if they are in the wrong order." },
      { question: "What is the time complexity of bubble sort?", answer: "The worst-case time complexity of bubble sort is O(n^2)." }
    ],
    context_header: "Computer Science (Class 12) > Unit 1 > Lesson 4: Algorithmic Strategies > 4.6 Bubble Sort",
    full_path_display: "TN Board > Class 12 > Computer Science > Unit 1 > Lesson 4 > 4.6 Bubble Sort",
    text: "Bubble sort is a simple sorting algorithm that repeatedly steps through the list to be sorted, compares each pair of adjacent items and swaps them if they are in the wrong order. The pass through the list is repeated until no swaps are needed. The worst-case and average complexity of bubble sort is O(n^2), where n is the number of items.",
    extraction: { method: "pdfplumber", confidence_score: 0.97, review_status: "reviewed" },
    verified: true,
    version: 2
  },
  {
    id: "cs_u1_l4_c006",
    courseId: "tnboard.class12.cs",
    unitId: "tnboard.class12.cs.reema_ed2.u1",
    subject: "Computer Science (Class 12)",
    textbook_source: "Computer Science 12th Std — Govt. of Tamil Nadu",
    chapter: "Unit 1: Problem Solving Techniques",
    lesson: "Lesson 4: Algorithmic Strategies",
    section: "4.7 Selection Sort Algorithm",
    content_type: "procedure",
    page_start: 40,
    page_end: 41,
    difficulty_level: "intermediate",
    keywords: ["selection sort", "minimum element", "sublist", "o(n^2)"],
    learning_objective: "Understand how selection sort finds the minimum element and places it in sorted order.",
    summary: "Selection sort divides the input list into sorted and unsorted sublists, repeatedly selecting the smallest element from the unsorted sublist. Complexity is O(n^2).",
    generated_questions: [
      { question: "What is selection sort?", answer: "Selection sort is an in-place comparison sort that repeatedly selects the minimum element from the unsorted sublist and moves it to the sorted sublist." }
    ],
    context_header: "Computer Science (Class 12) > Unit 1 > Lesson 4: Algorithmic Strategies > 4.7 Selection Sort",
    full_path_display: "TN Board > Class 12 > Computer Science > Unit 1 > Lesson 4 > 4.7 Selection Sort",
    text: "The selection sort algorithm sorts an array by repeatedly finding the minimum element from unsorted part and putting it at the beginning. The algorithm maintains two subarrays: the subarray which is already sorted, and the remaining subarray which is unsorted. Its time complexity is O(n^2) in all cases.",
    extraction: { method: "pdfplumber", confidence_score: 0.96, review_status: "reviewed" },
    verified: true,
    version: 2
  },
  {
    id: "cs_u1_l4_c007",
    courseId: "tnboard.class12.cs",
    unitId: "tnboard.class12.cs.reema_ed2.u1",
    subject: "Computer Science (Class 12)",
    textbook_source: "Computer Science 12th Std — Govt. of Tamil Nadu",
    chapter: "Unit 1: Problem Solving Techniques",
    lesson: "Lesson 4: Algorithmic Strategies",
    section: "4.8 Insertion Sort Algorithm",
    content_type: "procedure",
    page_start: 42,
    page_end: 42,
    difficulty_level: "intermediate",
    keywords: ["insertion sort", "card sorting", "sorted sublist", "o(n^2)"],
    learning_objective: "Explain how insertion sort builds the final sorted array one item at a time.",
    summary: "Insertion sort builds the sorted array one element at a time by comparing and inserting elements into their correct position. Worst-case running time is O(n^2).",
    generated_questions: [
      { question: "How does insertion sort work?", answer: "Insertion sort builds the sorted array one item at a time, taking each element and inserting it into its proper sorted position." }
    ],
    context_header: "Computer Science (Class 12) > Unit 1 > Lesson 4: Algorithmic Strategies > 4.8 Insertion Sort",
    full_path_display: "TN Board > Class 12 > Computer Science > Unit 1 > Lesson 4 > 4.8 Insertion Sort",
    text: "Insertion sort is a simple sorting algorithm that builds the final sorted array one item at a time. It works by taking elements from the list one by one and inserting them into their correct position in a new sorted list, similar to sorting playing cards in your hands. Time complexity is O(n^2) in the worst case.",
    extraction: { method: "pdfplumber", confidence_score: 0.95, review_status: "reviewed" },
    verified: true,
    version: 2
  },
  {
    id: "cs_u1_l4_c008",
    courseId: "tnboard.class12.cs",
    unitId: "tnboard.class12.cs.reema_ed2.u1",
    subject: "Computer Science (Class 12)",
    textbook_source: "Computer Science 12th Std — Govt. of Tamil Nadu",
    chapter: "Unit 1: Problem Solving Techniques",
    lesson: "Lesson 4: Algorithmic Strategies",
    section: "4.9 Dynamic Programming",
    content_type: "definition",
    page_start: 43,
    page_end: 44,
    difficulty_level: "advanced",
    keywords: ["dynamic programming", "memoization", "overlapping subproblems", "optimal substructure"],
    learning_objective: "Define dynamic programming and explain memoization for overlapping subproblems.",
    summary: "Dynamic programming solves complex problems by breaking them into overlapping subproblems and storing the solutions using memoization to avoid redundant computations.",
    generated_questions: [
      { question: "What is dynamic programming?", answer: "Dynamic programming is an algorithmic technique used to solve problems with overlapping subproblems and optimal substructure by caching computed subproblem results." },
      { question: "What is memoization?", answer: "Memoization is an optimization technique used to speed up computer programs by storing the results of expensive function calls." }
    ],
    context_header: "Computer Science (Class 12) > Unit 1 > Lesson 4: Algorithmic Strategies > 4.9 Dynamic Programming",
    full_path_display: "TN Board > Class 12 > Computer Science > Unit 1 > Lesson 4 > 4.9 Dynamic Programming",
    text: "Dynamic programming is an algorithmic design technique used when the solution to a problem can be viewed as the result of a sequence of decisions. It is applied when the problem has overlapping subproblems and optimal substructure properties. Instead of recomputing subproblem solutions, it solves each once and saves the answer in a table (memoization).",
    extraction: { method: "pdfplumber", confidence_score: 0.99, review_status: "reviewed" },
    verified: true,
    version: 2
  }
];

// Initial conversation thread demonstrating grounded RAG output with citations
export const SEED_MESSAGES = [
  {
    id: "m-seed-1",
    sender: "user",
    timestamp: "10:14 AM",
    text: "What are the essential characteristics of an algorithm and what is its worst-case time complexity?"
  },
  {
    id: "m-seed-2",
    sender: "assistant",
    timestamp: "10:14 AM",
    grounded: true,
    text: `Based on the official **Class 12 Computer Science Textbook** [1]:

• **Essential Characteristics**: An algorithm must possess **Finiteness** (terminates after a finite number of steps), **Definiteness** (operations clearly defined), **Input**, **Output**, and **Correctness** [1].

• **Time Complexity & Worst-Case**: Time complexity quantifies the execution duration as a function of input size. The upper bound in the worst-case scenario is formalized using **Big-O notation** ($O(n)$) [2].`,
    citations: [
      { id: 1, sourceId: "cs_u1_l4_c001", page: 31 },
      { id: 2, sourceId: "cs_u1_l4_c002", page: 32 }
    ]
  }
];

// Seed source cards for Source Rail UI inspection
export const SEED_SOURCES = [
  {
    id: "cs_u1_l4_c001",
    citationNum: 1,
    page: "pg. 31",
    book: "Computer Science 12th Std — Govt. of Tamil Nadu",
    author: "Tamil Nadu State Board Textbook",
    excerpt: "An algorithm must possess the following properties: Input, Output, Finiteness, Definiteness, and Correctness.",
    fullText: "An algorithm is a finite set of instructions to accomplish a particular task. An algorithm must possess the following properties:\n1. Input: Zero or more quantities supplied externally.\n2. Output: At least one result is produced.\n3. Finiteness: Algorithm must terminate after a finite number of steps.\n4. Definiteness: All operations must be clearly and unambiguously defined.\n5. Correctness: The algorithm must be free from errors.",
    relevanceScore: 0.98,
    contextHeader: "Computer Science (Class 12) > Unit 1 > Lesson 4: Algorithmic Strategies > 4.2 Characteristics of an Algorithm",
    fullPathDisplay: "TN Board > Class 12 > Computer Science > Unit 1 > Lesson 4 > 4.2 Characteristics of an Algorithm",
    sectionTitle: "4.2 Characteristics of an Algorithm",
    confidence: "high",
    verified: true
  },
  {
    id: "cs_u1_l4_c002",
    citationNum: 2,
    page: "pg. 32",
    book: "Computer Science 12th Std — Govt. of Tamil Nadu",
    author: "Tamil Nadu State Board Textbook",
    excerpt: "Big-O notation, denoted as O(n), is used to describe the upper bound of an algorithm's running time in the worst-case scenario.",
    fullText: "Time complexity of an algorithm quantifies the amount of time taken by an algorithm to run as a function of the length of the input. Big-O notation, denoted as O(n), is used to describe the upper bound of an algorithm's running time. It represents the worst-case scenario for an algorithm's execution time.",
    relevanceScore: 0.95,
    contextHeader: "Computer Science (Class 12) > Unit 1 > Lesson 4: Algorithmic Strategies > 4.3 Big-O Notation",
    fullPathDisplay: "TN Board > Class 12 > Computer Science > Unit 1 > Lesson 4 > 4.3 Big-O Notation",
    sectionTitle: "4.3 Big-O Notation and Time Complexity",
    confidence: "high",
    verified: true
  }
];
