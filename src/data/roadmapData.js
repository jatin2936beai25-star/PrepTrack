// ─────────────────────────────────────────────────────────────────────────────
// PrepTrack — Level-Based Placement Preparation Roadmaps
// Beginner → 60 days | Intermediate → 45 days | Advanced → 30 days
// ─────────────────────────────────────────────────────────────────────────────

export const TAG_COLORS = {
  DSA:            'var(--color-primary)',
  Aptitude:       'var(--color-info)',
  CS:             'var(--color-warning)',
  'System Design':'#a78bfa',
  Projects:       'var(--color-success)',
  Resume:         '#f472b6',
  'Mock Test':    'var(--color-danger)',
  Revision:       '#fb923c',
  Basics:         '#34d399',
};

// ─────────────────────────────────────────────────────────────────────────────
// LEVEL META (shown on the onboarding / selector screen)
// ─────────────────────────────────────────────────────────────────────────────
export const LEVELS = {
  beginner: {
    key:         'beginner',
    label:       'Beginner',
    emoji:       '🌱',
    tagline:     'Starting from scratch',
    duration:    60,
    color:       '#22c55e',
    gradient:    'linear-gradient(135deg,#064e3b 0%,#0f1115 100%)',
    badge:       '60-Day Plan',
    description: 'Perfect if you are new to DSA or competitive programming. We start from arrays, move through all fundamental topics, and end with company mocks.',
    suits:       ['New to DSA / programming', 'No prior competitive programming', 'Wants a thorough, step-by-step plan'],
  },
  intermediate: {
    key:         'intermediate',
    label:       'Intermediate',
    emoji:       '⚡',
    tagline:     'Sharpen your skills',
    duration:    45,
    color:       '#6366f1',
    gradient:    'linear-gradient(135deg,#1e1b4b 0%,#0f1115 100%)',
    badge:       '45-Day Plan',
    description: 'For those who know the basics but need to strengthen Medium–Hard DSA, CS theory, and System Design before placements.',
    suits:       ['Solved 50–150 LeetCode Easy/Medium', 'Comfortable with basic data structures', 'Needs structured company-specific prep'],
  },
  advanced: {
    key:         'advanced',
    label:       'Advanced',
    emoji:       '🔥',
    tagline:     'Crack top companies',
    duration:    30,
    color:       '#ef4444',
    gradient:    'linear-gradient(135deg,#450a0a 0%,#0f1115 100%)',
    badge:       '30-Day Plan',
    description: 'An intense sprint for strong coders targeting FAANG / top-tier companies. Hard problems, advanced system design, and full-length mocks every few days.',
    suits:       ['Solved 200+ LeetCode problems', 'Comfortable with Hard problems', 'Targeting Google / Amazon / Meta / top MNCs'],
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// PHASES PER LEVEL
// ─────────────────────────────────────────────────────────────────────────────
export const phasesBeginner = [
  { id: 1, name: 'Programming & Arrays Basics', days: '1 – 12',  color: '#22c55e',              icon: '🌱' },
  { id: 2, name: 'Core Data Structures',        days: '13 – 28', color: 'var(--color-primary)',  icon: '💻' },
  { id: 3, name: 'Algorithms & Problem Solving',days: '29 – 42', color: 'var(--color-info)',     icon: '🧩' },
  { id: 4, name: 'CS Fundamentals',             days: '43 – 52', color: 'var(--color-warning)',  icon: '📚' },
  { id: 5, name: 'Projects, Resume & Aptitude', days: '53 – 57', color: '#f472b6',              icon: '📄' },
  { id: 6, name: 'Mock Tests & Final Revision', days: '58 – 60', color: 'var(--color-danger)',   icon: '🎯' },
];

export const phasesIntermediate = [
  { id: 1, name: 'DSA Foundation Solidify',  days: '1 – 12',  color: 'var(--color-primary)',  icon: '💻' },
  { id: 2, name: 'Advanced DSA',             days: '13 – 28', color: 'var(--color-info)',     icon: '🧩' },
  { id: 3, name: 'CS Fundamentals',          days: '29 – 35', color: 'var(--color-warning)',  icon: '📚' },
  { id: 4, name: 'System Design',            days: '36 – 40', color: '#a78bfa',              icon: '🏗️'  },
  { id: 5, name: 'Mock & Final Revision',    days: '41 – 45', color: 'var(--color-danger)',   icon: '🎯' },
];

export const phasesAdvanced = [
  { id: 1, name: 'Hard DSA Sprint',        days: '1 – 10',  color: '#ef4444',              icon: '🔥' },
  { id: 2, name: 'System Design Deep Dive',days: '11 – 18', color: '#a78bfa',              icon: '🏗️'  },
  { id: 3, name: 'CS Theory & LLD',        days: '19 – 22', color: 'var(--color-warning)',  icon: '📚' },
  { id: 4, name: 'Company Mock Sprints',   days: '23 – 30', color: 'var(--color-danger)',   icon: '🎯' },
];

// ─────────────────────────────────────────────────────────────────────────────
// ██████████████████████████  BEGINNER PLAN (60 DAYS)  ████████████████████████
// ─────────────────────────────────────────────────────────────────────────────
export const planBeginner = [
  // ── PHASE 1: Programming & Array Basics (Days 1-12) ──────────────────────
  { day:1, phase:1, theme:'Programming Basics & Setup', tags:['Basics','DSA'],
    tasks:[
      { id:'b1t1', label:'Set up VSCode + install Java/C++/Python', done:false },
      { id:'b1t2', label:'Learn: Variables, Data Types, Operators', done:false },
      { id:'b1t3', label:'Practice: Write basic I/O programs (5 programs)', done:false },
      { id:'b1t4', label:'Aptitude: 10 Number System basics', done:false },
    ]},
  { day:2, phase:1, theme:'Conditionals & Loops', tags:['Basics'],
    tasks:[
      { id:'b2t1', label:'Learn: if-else, switch statements', done:false },
      { id:'b2t2', label:'Learn: for, while, do-while loops', done:false },
      { id:'b2t3', label:'Practice: Print patterns (star pyramid etc.) — 5 programs', done:false },
      { id:'b2t4', label:'Aptitude: 10 Percentage problems', done:false },
    ]},
  { day:3, phase:1, theme:'Functions & Recursion — Intro', tags:['Basics'],
    tasks:[
      { id:'b3t1', label:'Learn: Functions, parameters, return values', done:false },
      { id:'b3t2', label:'Learn: Recursion concept (factorial, fibonacci)', done:false },
      { id:'b3t3', label:'Practice: Write 5 recursive programs', done:false },
      { id:'b3t4', label:'Aptitude: 10 Profit & Loss problems', done:false },
    ]},
  { day:4, phase:1, theme:'Arrays — Introduction', tags:['DSA'],
    tasks:[
      { id:'b4t1', label:'Learn: What is an array, memory layout', done:false },
      { id:'b4t2', label:'Learn: Traversal, insertion, deletion', done:false },
      { id:'b4t3', label:'LeetCode: Two Sum (#1)', done:false },
      { id:'b4t4', label:'LeetCode: Contains Duplicate (#217)', done:false },
    ]},
  { day:5, phase:1, theme:'Arrays — Sorting & Searching', tags:['DSA'],
    tasks:[
      { id:'b5t1', label:'Learn: Bubble Sort, Selection Sort, Insertion Sort', done:false },
      { id:'b5t2', label:'Learn: Linear Search vs Binary Search', done:false },
      { id:'b5t3', label:'LeetCode: Binary Search (#704)', done:false },
      { id:'b5t4', label:'Aptitude: 10 Time & Work problems', done:false },
    ]},
  { day:6, phase:1, theme:'Arrays — Two Pointer Technique', tags:['DSA','Aptitude'],
    tasks:[
      { id:'b6t1', label:'Learn: Two Pointer concept with examples', done:false },
      { id:'b6t2', label:'LeetCode: Valid Palindrome (#125)', done:false },
      { id:'b6t3', label:'LeetCode: Three Sum (#15)', done:false },
      { id:'b6t4', label:'Aptitude: 10 Speed & Distance problems', done:false },
    ]},
  { day:7, phase:1, theme:'Arrays — Sliding Window', tags:['DSA'],
    tasks:[
      { id:'b7t1', label:'Learn: Sliding Window concept with examples', done:false },
      { id:'b7t2', label:'LeetCode: Longest Substring Without Repeating Chars (#3)', done:false },
      { id:'b7t3', label:'LeetCode: Best Time to Buy & Sell Stock (#121)', done:false },
      { id:'b7t4', label:'Aptitude: 10 Logical Reasoning basics', done:false },
    ]},
  { day:8, phase:1, theme:'Week 1 Revision', tags:['Revision','Aptitude'],
    tasks:[
      { id:'b8t1', label:'Re-solve Day 4–7 problems without looking at hints', done:false },
      { id:'b8t2', label:'Aptitude: 25-question mixed timed test (30 min)', done:false },
      { id:'b8t3', label:'Create notes: Arrays cheat-sheet', done:false },
    ]},
  { day:9, phase:1, theme:'Hashing & HashMap Basics', tags:['DSA'],
    tasks:[
      { id:'b9t1', label:'Learn: HashMap / HashSet concept & Big-O', done:false },
      { id:'b9t2', label:'LeetCode: Valid Anagram (#242)', done:false },
      { id:'b9t3', label:'LeetCode: Group Anagrams (#49)', done:false },
      { id:'b9t4', label:'LeetCode: Top K Frequent Elements (#347)', done:false },
    ]},
  { day:10, phase:1, theme:'Prefix Sum & Bit Manipulation Basics', tags:['DSA'],
    tasks:[
      { id:'b10t1', label:'Learn: Prefix Sum array technique', done:false },
      { id:'b10t2', label:'LeetCode: Range Sum Query - Immutable (#303)', done:false },
      { id:'b10t3', label:'Learn: AND, OR, XOR, left/right shift', done:false },
      { id:'b10t4', label:'LeetCode: Missing Number (#268)', done:false },
    ]},
  { day:11, phase:1, theme:'Strings — Basics & Manipulation', tags:['DSA','Aptitude'],
    tasks:[
      { id:'b11t1', label:'Learn: String operations (reverse, substring, split)', done:false },
      { id:'b11t2', label:'LeetCode: Reverse String (#344)', done:false },
      { id:'b11t3', label:'LeetCode: Palindrome Number (#9)', done:false },
      { id:'b11t4', label:'Aptitude: 10 Verbal — Error Spotting problems', done:false },
    ]},
  { day:12, phase:1, theme:'Phase 1 Mini Mock Test', tags:['Mock Test'],
    tasks:[
      { id:'b12t1', label:'Solve 3 Easy LeetCode problems (timed, 60 min)', done:false },
      { id:'b12t2', label:'Aptitude: 20-question timed test', done:false },
      { id:'b12t3', label:'Review & fix all incorrect answers', done:false },
    ]},

  // ── PHASE 2: Core Data Structures (Days 13-28) ────────────────────────────
  { day:13, phase:2, theme:'Stack — Concept & Problems', tags:['DSA'],
    tasks:[
      { id:'b13t1', label:'Learn: Stack (LIFO) with push/pop operations', done:false },
      { id:'b13t2', label:'Implement Stack from scratch using array', done:false },
      { id:'b13t3', label:'LeetCode: Valid Parentheses (#20)', done:false },
      { id:'b13t4', label:'LeetCode: Min Stack (#155)', done:false },
    ]},
  { day:14, phase:2, theme:'Queue & Deque', tags:['DSA'],
    tasks:[
      { id:'b14t1', label:'Learn: Queue (FIFO) with enqueue/dequeue', done:false },
      { id:'b14t2', label:'Implement Queue from scratch using array', done:false },
      { id:'b14t3', label:'LeetCode: Implement Queue using Stacks (#232)', done:false },
      { id:'b14t4', label:'Aptitude: 10 Syllogism problems', done:false },
    ]},
  { day:15, phase:2, theme:'Linked Lists — Basics', tags:['DSA'],
    tasks:[
      { id:'b15t1', label:'Learn: Singly Linked List, Node structure', done:false },
      { id:'b15t2', label:'Implement LL: insert, delete, traverse', done:false },
      { id:'b15t3', label:'LeetCode: Reverse Linked List (#206)', done:false },
      { id:'b15t4', label:'LeetCode: Merge Two Sorted Lists (#21)', done:false },
    ]},
  { day:16, phase:2, theme:'Linked Lists — Medium', tags:['DSA','Aptitude'],
    tasks:[
      { id:'b16t1', label:'LeetCode: Linked List Cycle (#141)', done:false },
      { id:'b16t2', label:'LeetCode: Remove Nth Node From End (#19)', done:false },
      { id:'b16t3', label:'LeetCode: Middle of Linked List (#876)', done:false },
      { id:'b16t4', label:'Aptitude: 10 Blood Relations problems', done:false },
    ]},
  { day:17, phase:2, theme:'Binary Trees — Intro & Traversals', tags:['DSA'],
    tasks:[
      { id:'b17t1', label:'Learn: Binary Tree, root/leaf/height concepts', done:false },
      { id:'b17t2', label:'Learn: Inorder, Preorder, Postorder traversals', done:false },
      { id:'b17t3', label:'LeetCode: Invert Binary Tree (#226)', done:false },
      { id:'b17t4', label:'LeetCode: Maximum Depth of Binary Tree (#104)', done:false },
    ]},
  { day:18, phase:2, theme:'Binary Trees — BFS & DFS', tags:['DSA'],
    tasks:[
      { id:'b18t1', label:'LeetCode: Level Order Traversal (#102)', done:false },
      { id:'b18t2', label:'LeetCode: Same Tree (#100)', done:false },
      { id:'b18t3', label:'LeetCode: Subtree of Another Tree (#572)', done:false },
      { id:'b18t4', label:'Aptitude: 10 Seating Arrangement problems', done:false },
    ]},
  { day:19, phase:2, theme:'Binary Trees — Medium', tags:['DSA'],
    tasks:[
      { id:'b19t1', label:'LeetCode: Balanced Binary Tree (#110)', done:false },
      { id:'b19t2', label:'LeetCode: Diameter of Binary Tree (#543)', done:false },
      { id:'b19t3', label:'LeetCode: Path Sum (#112)', done:false },
      { id:'b19t4', label:'Aptitude: 10 Direction Sense problems', done:false },
    ]},
  { day:20, phase:2, theme:'BST — Binary Search Tree', tags:['DSA'],
    tasks:[
      { id:'b20t1', label:'Learn: BST properties & operations', done:false },
      { id:'b20t2', label:'LeetCode: Validate BST (#98)', done:false },
      { id:'b20t3', label:'LeetCode: Search in BST (#700)', done:false },
      { id:'b20t4', label:'LeetCode: Lowest Common Ancestor of BST (#235)', done:false },
    ]},
  { day:21, phase:2, theme:'Week 3 Revision', tags:['Revision','Aptitude'],
    tasks:[
      { id:'b21t1', label:'Re-solve: 3 tree problems from days 17–20', done:false },
      { id:'b21t2', label:'Aptitude: 25-question timed mixed test', done:false },
      { id:'b21t3', label:'Create: Trees cheat-sheet', done:false },
    ]},
  { day:22, phase:2, theme:'Heap / Priority Queue', tags:['DSA'],
    tasks:[
      { id:'b22t1', label:'Learn: Min-Heap, Max-Heap concepts', done:false },
      { id:'b22t2', label:'LeetCode: Kth Largest Element in Array (#215)', done:false },
      { id:'b22t3', label:'LeetCode: Last Stone Weight (#1046)', done:false },
      { id:'b22t4', label:'Aptitude: 10 Para Jumbles problems', done:false },
    ]},
  { day:23, phase:2, theme:'Recursion & Backtracking Basics', tags:['DSA'],
    tasks:[
      { id:'b23t1', label:'Learn: Backtracking concept with examples', done:false },
      { id:'b23t2', label:'LeetCode: Subsets (#78)', done:false },
      { id:'b23t3', label:'LeetCode: Permutations (#46)', done:false },
      { id:'b23t4', label:'LeetCode: Combination Sum (#39)', done:false },
    ]},
  { day:24, phase:2, theme:'Backtracking — Word & Grid Problems', tags:['DSA'],
    tasks:[
      { id:'b24t1', label:'LeetCode: Word Search (#79)', done:false },
      { id:'b24t2', label:'LeetCode: Letter Combinations of Phone (#17)', done:false },
      { id:'b24t3', label:'LeetCode: Palindrome Partitioning (#131)', done:false },
      { id:'b24t4', label:'Aptitude: 10 Reading Comprehension', done:false },
    ]},
  { day:25, phase:2, theme:'Graph Basics — BFS', tags:['DSA'],
    tasks:[
      { id:'b25t1', label:'Learn: Graph representation (Adj List, Adj Matrix)', done:false },
      { id:'b25t2', label:'Learn: BFS algorithm — implementation', done:false },
      { id:'b25t3', label:'LeetCode: Number of Islands (#200)', done:false },
      { id:'b25t4', label:'LeetCode: Flood Fill (#733)', done:false },
    ]},
  { day:26, phase:2, theme:'Graph Basics — DFS', tags:['DSA'],
    tasks:[
      { id:'b26t1', label:'Learn: DFS algorithm — implementation', done:false },
      { id:'b26t2', label:'LeetCode: Clone Graph (#133)', done:false },
      { id:'b26t3', label:'LeetCode: Max Area of Island (#695)', done:false },
      { id:'b26t4', label:'Aptitude: 10 Probability problems', done:false },
    ]},
  { day:27, phase:2, theme:'Graph — Cycle & Connectivity', tags:['DSA'],
    tasks:[
      { id:'b27t1', label:'LeetCode: Course Schedule (#207)', done:false },
      { id:'b27t2', label:'LeetCode: Pacific Atlantic Water Flow (#417)', done:false },
      { id:'b27t3', label:'Learn: Union-Find (Disjoint Set Union)', done:false },
    ]},
  { day:28, phase:2, theme:'Phase 2 Mock Test', tags:['Mock Test'],
    tasks:[
      { id:'b28t1', label:'Solve 4 mixed Easy/Medium problems (2 hours)', done:false },
      { id:'b28t2', label:'Aptitude: 30-question full timed test', done:false },
      { id:'b28t3', label:'Note all weak areas for revision', done:false },
    ]},

  // ── PHASE 3: Algorithms & Problem Solving (Days 29-42) ───────────────────
  { day:29, phase:3, theme:'Greedy Algorithms', tags:['DSA'],
    tasks:[
      { id:'b29t1', label:'Learn: Greedy strategy with examples', done:false },
      { id:'b29t2', label:'LeetCode: Jump Game (#55)', done:false },
      { id:'b29t3', label:'LeetCode: Merge Intervals (#56)', done:false },
      { id:'b29t4', label:'LeetCode: Gas Station (#134)', done:false },
    ]},
  { day:30, phase:3, theme:'Sorting Algorithms Deep Dive', tags:['DSA','Aptitude'],
    tasks:[
      { id:'b30t1', label:'Implement: Merge Sort from scratch', done:false },
      { id:'b30t2', label:'Implement: Quick Sort from scratch', done:false },
      { id:'b30t3', label:'LeetCode: Sort Colors (#75)', done:false },
      { id:'b30t4', label:'Aptitude: 10 Number System advanced', done:false },
    ]},
  { day:31, phase:3, theme:'Binary Search — Advanced', tags:['DSA'],
    tasks:[
      { id:'b31t1', label:'LeetCode: Search in Rotated Sorted Array (#33)', done:false },
      { id:'b31t2', label:'LeetCode: Find Minimum in Rotated Array (#153)', done:false },
      { id:'b31t3', label:'LeetCode: Koko Eating Bananas (#875)', done:false },
      { id:'b31t4', label:'Aptitude: 10 Profit & Loss advanced', done:false },
    ]},
  { day:32, phase:3, theme:'Dynamic Programming — 1D Intro', tags:['DSA'],
    tasks:[
      { id:'b32t1', label:'Learn: DP concept — memoization vs tabulation', done:false },
      { id:'b32t2', label:'LeetCode: Climbing Stairs (#70)', done:false },
      { id:'b32t3', label:'LeetCode: House Robber (#198)', done:false },
      { id:'b32t4', label:'LeetCode: Min Cost Climbing Stairs (#746)', done:false },
    ]},
  { day:33, phase:3, theme:'Dynamic Programming — Classic 1D', tags:['DSA'],
    tasks:[
      { id:'b33t1', label:'LeetCode: Coin Change (#322)', done:false },
      { id:'b33t2', label:'LeetCode: Longest Increasing Subsequence (#300)', done:false },
      { id:'b33t3', label:'LeetCode: Maximum Product Subarray (#152)', done:false },
      { id:'b33t4', label:'Aptitude: 15 Logical Reasoning problems', done:false },
    ]},
  { day:34, phase:3, theme:'Dynamic Programming — 2D', tags:['DSA'],
    tasks:[
      { id:'b34t1', label:'LeetCode: Unique Paths (#62)', done:false },
      { id:'b34t2', label:'LeetCode: Longest Common Subsequence (#1143)', done:false },
      { id:'b34t3', label:'LeetCode: Edit Distance (#72)', done:false },
      { id:'b34t4', label:'Aptitude: 10 Verbal Ability problems', done:false },
    ]},
  { day:35, phase:3, theme:'Week 5 Revision + DP Practice', tags:['Revision'],
    tasks:[
      { id:'b35t1', label:'Re-solve: 2 DP problems from days 32–34', done:false },
      { id:'b35t2', label:'LeetCode: Target Sum (#494)', done:false },
      { id:'b35t3', label:'Create: DP patterns cheat-sheet', done:false },
    ]},
  { day:36, phase:3, theme:'Tries & Bit Manipulation', tags:['DSA'],
    tasks:[
      { id:'b36t1', label:'Learn: Trie data structure', done:false },
      { id:'b36t2', label:'LeetCode: Implement Trie (#208)', done:false },
      { id:'b36t3', label:'LeetCode: Number of 1 Bits (#191)', done:false },
      { id:'b36t4', label:'LeetCode: Counting Bits (#338)', done:false },
    ]},
  { day:37, phase:3, theme:'Heap Advanced + Intervals', tags:['DSA'],
    tasks:[
      { id:'b37t1', label:'LeetCode: Find Median from Data Stream (#295)', done:false },
      { id:'b37t2', label:'LeetCode: Insert Interval (#57)', done:false },
      { id:'b37t3', label:'LeetCode: Non-Overlapping Intervals (#435)', done:false },
      { id:'b37t4', label:'Aptitude: 25-question timed mixed test', done:false },
    ]},
  { day:38, phase:3, theme:'Graph — Topological Sort & Shortest Path', tags:['DSA'],
    tasks:[
      { id:'b38t1', label:'LeetCode: Course Schedule II (#210)', done:false },
      { id:'b38t2', label:"Learn: Dijkstra's Algorithm", done:false },
      { id:'b38t3', label:'LeetCode: Network Delay Time (#743)', done:false },
    ]},
  { day:39, phase:3, theme:'LRU Cache & Design Problems', tags:['DSA'],
    tasks:[
      { id:'b39t1', label:'LeetCode: LRU Cache (#146)', done:false },
      { id:'b39t2', label:'LeetCode: Task Scheduler (#621)', done:false },
      { id:'b39t3', label:'LeetCode: Daily Temperatures (#739)', done:false },
      { id:'b39t4', label:'Aptitude: 10 Percentage advanced', done:false },
    ]},
  { day:40, phase:3, theme:'Mixed Medium Problems Practice', tags:['DSA'],
    tasks:[
      { id:'b40t1', label:'LeetCode: Trapping Rain Water (#42)', done:false },
      { id:'b40t2', label:'LeetCode: Word Search (#79)', done:false },
      { id:'b40t3', label:'LeetCode: Largest Rectangle in Histogram (#84)', done:false },
    ]},
  { day:41, phase:3, theme:'Graph Advanced — Union Find', tags:['DSA'],
    tasks:[
      { id:'b41t1', label:'LeetCode: Number of Connected Components (#323)', done:false },
      { id:'b41t2', label:'LeetCode: Redundant Connection (#684)', done:false },
      { id:'b41t3', label:'LeetCode: Word Ladder (#127)', done:false },
      { id:'b41t4', label:'Aptitude: 10 Mixed Verbal problems', done:false },
    ]},
  { day:42, phase:3, theme:'Phase 3 Mock Test', tags:['Mock Test'],
    tasks:[
      { id:'b42t1', label:'Solve 5 mixed problems (1 Easy, 3 Medium, 1 Hard) — timed', done:false },
      { id:'b42t2', label:'Aptitude: Full 35-question timed test', done:false },
      { id:'b42t3', label:'Review wrong answers; revisit weak topics', done:false },
    ]},

  // ── PHASE 4: CS Fundamentals (Days 43-52) ────────────────────────────────
  { day:43, phase:4, theme:'OS — Processes & Scheduling', tags:['CS'],
    tasks:[
      { id:'b43t1', label:'OS: Process vs Thread — concepts', done:false },
      { id:'b43t2', label:'OS: Scheduling — FCFS, SJF, Round Robin', done:false },
      { id:'b43t3', label:'Solve 20 OS interview questions', done:false },
    ]},
  { day:44, phase:4, theme:'OS — Memory & Synchronization', tags:['CS'],
    tasks:[
      { id:'b44t1', label:'OS: Paging, Virtual Memory, Page Replacement', done:false },
      { id:'b44t2', label:'OS: Semaphores, Mutex, Deadlock conditions', done:false },
      { id:'b44t3', label:'Aptitude: 10 Logical problems', done:false },
    ]},
  { day:45, phase:4, theme:'DBMS — SQL & Normalization', tags:['CS'],
    tasks:[
      { id:'b45t1', label:'DBMS: Normalization 1NF → BCNF with examples', done:false },
      { id:'b45t2', label:'DBMS: SQL Joins, GROUP BY, HAVING', done:false },
      { id:'b45t3', label:'SQL Practice: 15 query problems', done:false },
    ]},
  { day:46, phase:4, theme:'DBMS — Transactions & Indexing', tags:['CS'],
    tasks:[
      { id:'b46t1', label:'DBMS: ACID Properties & Isolation Levels', done:false },
      { id:'b46t2', label:'DBMS: B-Tree Indexing concepts', done:false },
      { id:'b46t3', label:'Solve 20 DBMS interview questions', done:false },
    ]},
  { day:47, phase:4, theme:'Computer Networks', tags:['CS'],
    tasks:[
      { id:'b47t1', label:'CN: OSI Model — all 7 layers in detail', done:false },
      { id:'b47t2', label:'CN: TCP/IP, DNS, HTTP/HTTPS, SSL', done:false },
      { id:'b47t3', label:'CN: TCP vs UDP, 3-way handshake', done:false },
    ]},
  { day:48, phase:4, theme:'OOP Concepts', tags:['CS'],
    tasks:[
      { id:'b48t1', label:'OOP: 4 Pillars with code examples', done:false },
      { id:'b48t2', label:'OOP: SOLID Principles explained', done:false },
      { id:'b48t3', label:'OOP: Design Patterns — Singleton, Factory', done:false },
      { id:'b48t4', label:'Aptitude: 15 mixed problems', done:false },
    ]},
  { day:49, phase:4, theme:'System Design — Intro Basics', tags:['System Design'],
    tasks:[
      { id:'b49t1', label:'SD: Scalability, Load Balancing, Caching basics', done:false },
      { id:'b49t2', label:'SD: CAP Theorem, SQL vs NoSQL', done:false },
      { id:'b49t3', label:'SD: Design URL Shortener (beginner level)', done:false },
    ]},
  { day:50, phase:4, theme:'System Design — Simple Designs', tags:['System Design'],
    tasks:[
      { id:'b50t1', label:'SD: Design Rate Limiter', done:false },
      { id:'b50t2', label:'SD: Design a simple Chat App', done:false },
      { id:'b50t3', label:'Aptitude: 20 mixed timed questions', done:false },
    ]},
  { day:51, phase:4, theme:'CS Theory Full Revision', tags:['CS','Revision'],
    tasks:[
      { id:'b51t1', label:'25 OS rapid-fire questions', done:false },
      { id:'b51t2', label:'25 DBMS rapid-fire questions', done:false },
      { id:'b51t3', label:'20 CN + OOP rapid-fire questions', done:false },
    ]},
  { day:52, phase:4, theme:'CS Fundamentals Mock', tags:['Mock Test'],
    tasks:[
      { id:'b52t1', label:'Timed mock: 20 OS + 20 DBMS + 10 CN', done:false },
      { id:'b52t2', label:'Write cheat-sheet: OS/DBMS/CN key points', done:false },
    ]},

  // ── PHASE 5: Projects, Resume & Aptitude (Days 53-57) ────────────────────
  { day:53, phase:5, theme:'Project Deep Dive', tags:['Projects'],
    tasks:[
      { id:'b53t1', label:'Prepare 2-min explanation for each project', done:false },
      { id:'b53t2', label:'Document: tech decisions, challenges, learnings', done:false },
      { id:'b53t3', label:'Push all projects to GitHub with good READMEs', done:false },
    ]},
  { day:54, phase:5, theme:'Resume Polish', tags:['Resume'],
    tasks:[
      { id:'b54t1', label:'Resume: ATS-friendly format check', done:false },
      { id:'b54t2', label:'Resume: Add all projects with impact bullets', done:false },
      { id:'b54t3', label:'Update LinkedIn profile — headline & skills', done:false },
    ]},
  { day:55, phase:5, theme:'HR & Behavioral Prep', tags:['Resume'],
    tasks:[
      { id:'b55t1', label:'Prepare STAR answers for top 10 HR questions', done:false },
      { id:'b55t2', label:'Prepare 2-min self introduction', done:false },
      { id:'b55t3', label:'Research your target companies', done:false },
    ]},
  { day:56, phase:5, theme:'Aptitude Full Drill', tags:['Aptitude'],
    tasks:[
      { id:'b56t1', label:'Aptitude: 30-question timed test — Quantitative', done:false },
      { id:'b56t2', label:'Aptitude: 20-question timed test — Logical', done:false },
      { id:'b56t3', label:'Aptitude: 15-question timed test — Verbal', done:false },
    ]},
  { day:57, phase:5, theme:'Weak Areas Targeted Practice', tags:['Revision','DSA'],
    tasks:[
      { id:'b57t1', label:'Re-solve your 5 hardest DSA problems', done:false },
      { id:'b57t2', label:'Re-read cheat-sheets (CS theory + DS)', done:false },
      { id:'b57t3', label:'Aptitude: 20-question mixed timed test', done:false },
    ]},

  // ── PHASE 6: Mock Tests & Final Revision (Days 58-60) ────────────────────
  { day:58, phase:6, theme:'Full Company Mock — Wipro / TCS / Infosys', tags:['Mock Test'],
    tasks:[
      { id:'b58t1', label:'Solve 4 company-tagged Easy/Medium problems', done:false },
      { id:'b58t2', label:'Aptitude: 40-question full-length mock', done:false },
      { id:'b58t3', label:'Practise 5 HR questions out loud', done:false },
    ]},
  { day:59, phase:6, theme:'Full Company Mock — Microsoft / Amazon', tags:['Mock Test'],
    tasks:[
      { id:'b59t1', label:'Solve 4 Medium Amazon/Microsoft-tagged problems', done:false },
      { id:'b59t2', label:'CS Theory: 25-question rapid-fire', done:false },
      { id:'b59t3', label:'Review all errors from today\'s mock', done:false },
    ]},
  { day:60, phase:6, theme:'Final Day — You Are Ready! 🚀', tags:['Revision','Mock Test'],
    tasks:[
      { id:'b60t1', label:'Revisit top 10 toughest problems', done:false },
      { id:'b60t2', label:'Read all cheat-sheets one final time', done:false },
      { id:'b60t3', label:'Trust the process — You\'ve got this! 🚀', done:false },
    ]},
];

// ─────────────────────────────────────────────────────────────────────────────
// ██████████████████████████  INTERMEDIATE PLAN (45 DAYS)  ████████████████████
// ─────────────────────────────────────────────────────────────────────────────
export const planIntermediate = [
  // ── PHASE 1: DSA Foundation Solidify (Days 1-12) ──────────────────────────
  { day:1, phase:1, theme:'Arrays & Hashing Mastery', tags:['DSA','Aptitude'],
    tasks:[
      { id:'i1t1', label:'LeetCode: Two Sum (#1)', done:false },
      { id:'i1t2', label:'LeetCode: Product of Array Except Self (#238)', done:false },
      { id:'i1t3', label:'LeetCode: Longest Consecutive Sequence (#128)', done:false },
      { id:'i1t4', label:'Aptitude: 10 Quantitative mixed problems', done:false },
    ]},
  { day:2, phase:1, theme:'Two Pointers + Sliding Window', tags:['DSA'],
    tasks:[
      { id:'i2t1', label:'LeetCode: Container With Most Water (#11)', done:false },
      { id:'i2t2', label:'LeetCode: Minimum Window Substring (#76)', done:false },
      { id:'i2t3', label:'LeetCode: Sliding Window Maximum (#239)', done:false },
      { id:'i2t4', label:'Aptitude: 10 Percentage problems', done:false },
    ]},
  { day:3, phase:1, theme:'Stack & Monotonic Stack', tags:['DSA'],
    tasks:[
      { id:'i3t1', label:'LeetCode: Daily Temperatures (#739)', done:false },
      { id:'i3t2', label:'LeetCode: Largest Rectangle in Histogram (#84)', done:false },
      { id:'i3t3', label:'LeetCode: Evaluate Reverse Polish Notation (#150)', done:false },
      { id:'i3t4', label:'Aptitude: 10 Profit & Loss problems', done:false },
    ]},
  { day:4, phase:1, theme:'Binary Search — Medium', tags:['DSA'],
    tasks:[
      { id:'i4t1', label:'LeetCode: Search in Rotated Sorted Array (#33)', done:false },
      { id:'i4t2', label:'LeetCode: Koko Eating Bananas (#875)', done:false },
      { id:'i4t3', label:'LeetCode: Median of Two Sorted Arrays (#4)', done:false },
      { id:'i4t4', label:'Aptitude: 10 Time & Work problems', done:false },
    ]},
  { day:5, phase:1, theme:'Linked Lists — Medium & Hard', tags:['DSA'],
    tasks:[
      { id:'i5t1', label:'LeetCode: Add Two Numbers (#2)', done:false },
      { id:'i5t2', label:'LeetCode: Reorder List (#143)', done:false },
      { id:'i5t3', label:'LeetCode: Find Duplicate Number (#287)', done:false },
      { id:'i5t4', label:'LeetCode: Merge K Sorted Lists (#23)', done:false },
    ]},
  { day:6, phase:1, theme:'Trees — Medium Problems', tags:['DSA','Aptitude'],
    tasks:[
      { id:'i6t1', label:'LeetCode: Binary Tree Right Side View (#199)', done:false },
      { id:'i6t2', label:'LeetCode: Count Good Nodes in BT (#1448)', done:false },
      { id:'i6t3', label:'LeetCode: Validate BST (#98)', done:false },
      { id:'i6t4', label:'Aptitude: 10 Logical Reasoning problems', done:false },
    ]},
  { day:7, phase:1, theme:'Trees — Hard + Heap', tags:['DSA'],
    tasks:[
      { id:'i7t1', label:'LeetCode: Binary Tree Maximum Path Sum (#124)', done:false },
      { id:'i7t2', label:'LeetCode: Serialize & Deserialize BT (#297)', done:false },
      { id:'i7t3', label:'LeetCode: Find Median from Data Stream (#295)', done:false },
    ]},
  { day:8, phase:1, theme:'Week 1 Revision', tags:['Revision','Aptitude'],
    tasks:[
      { id:'i8t1', label:'Re-solve 3 hardest problems from week 1', done:false },
      { id:'i8t2', label:'Aptitude: 30-question timed mixed test', done:false },
      { id:'i8t3', label:'Create: Arrays, Trees, Stack cheat-sheet', done:false },
    ]},
  { day:9, phase:1, theme:'Backtracking — All Patterns', tags:['DSA'],
    tasks:[
      { id:'i9t1', label:'LeetCode: Subsets II (#90)', done:false },
      { id:'i9t2', label:'LeetCode: Word Search (#79)', done:false },
      { id:'i9t3', label:'LeetCode: N-Queens (#51)', done:false },
      { id:'i9t4', label:'Aptitude: 10 Blood Relations problems', done:false },
    ]},
  { day:10, phase:1, theme:'Tries + Bit Manipulation', tags:['DSA'],
    tasks:[
      { id:'i10t1', label:'LeetCode: Implement Trie (#208)', done:false },
      { id:'i10t2', label:'LeetCode: Design Add & Search Words (#211)', done:false },
      { id:'i10t3', label:'LeetCode: Sum of Two Integers (#371)', done:false },
      { id:'i10t4', label:'Aptitude: 10 Verbal problems', done:false },
    ]},
  { day:11, phase:1, theme:'Greedy + Intervals', tags:['DSA'],
    tasks:[
      { id:'i11t1', label:'LeetCode: Jump Game II (#45)', done:false },
      { id:'i11t2', label:'LeetCode: Merge Intervals (#56)', done:false },
      { id:'i11t3', label:'LeetCode: Meeting Rooms II (#253)', done:false },
      { id:'i11t4', label:'Aptitude: 10 Seating Arrangement problems', done:false },
    ]},
  { day:12, phase:1, theme:'Phase 1 Mock Test', tags:['Mock Test'],
    tasks:[
      { id:'i12t1', label:'Solve 4 Medium problems (timed, 90 min)', done:false },
      { id:'i12t2', label:'Aptitude: 30-question full-length timed test', done:false },
      { id:'i12t3', label:'Identify weak topics from Phase 1', done:false },
    ]},

  // ── PHASE 2: Advanced DSA (Days 13-28) ───────────────────────────────────
  { day:13, phase:2, theme:'Graphs — BFS & DFS', tags:['DSA'],
    tasks:[
      { id:'i13t1', label:'LeetCode: Number of Islands (#200)', done:false },
      { id:'i13t2', label:'LeetCode: Clone Graph (#133)', done:false },
      { id:'i13t3', label:'LeetCode: Pacific Atlantic Water Flow (#417)', done:false },
      { id:'i13t4', label:'LeetCode: Surrounded Regions (#130)', done:false },
    ]},
  { day:14, phase:2, theme:'Graphs — Topological Sort', tags:['DSA'],
    tasks:[
      { id:'i14t1', label:'LeetCode: Course Schedule (#207)', done:false },
      { id:'i14t2', label:'LeetCode: Course Schedule II (#210)', done:false },
      { id:'i14t3', label:'LeetCode: Alien Dictionary (#269)', done:false },
    ]},
  { day:15, phase:2, theme:'Graphs — Shortest Path', tags:['DSA','Aptitude'],
    tasks:[
      { id:'i15t1', label:"Dijkstra's Algorithm — implementation", done:false },
      { id:'i15t2', label:'LeetCode: Network Delay Time (#743)', done:false },
      { id:'i15t3', label:'LeetCode: Cheapest Flights Within K Stops (#787)', done:false },
      { id:'i15t4', label:'Aptitude: 20 mixed timed problems', done:false },
    ]},
  { day:16, phase:2, theme:'Graphs — Union Find', tags:['DSA'],
    tasks:[
      { id:'i16t1', label:'LeetCode: Number of Connected Components (#323)', done:false },
      { id:'i16t2', label:'LeetCode: Redundant Connection (#684)', done:false },
      { id:'i16t3', label:'LeetCode: Word Ladder (#127)', done:false },
    ]},
  { day:17, phase:2, theme:'1D Dynamic Programming', tags:['DSA'],
    tasks:[
      { id:'i17t1', label:'LeetCode: House Robber (#198)', done:false },
      { id:'i17t2', label:'LeetCode: House Robber II (#213)', done:false },
      { id:'i17t3', label:'LeetCode: Longest Palindromic Substring (#5)', done:false },
      { id:'i17t4', label:'LeetCode: Palindromic Substrings (#647)', done:false },
    ]},
  { day:18, phase:2, theme:'DP — Kadane & Sequence', tags:['DSA'],
    tasks:[
      { id:'i18t1', label:'LeetCode: Maximum Product Subarray (#152)', done:false },
      { id:'i18t2', label:'LeetCode: Longest Increasing Subsequence (#300)', done:false },
      { id:'i18t3', label:'LeetCode: Decode Ways (#91)', done:false },
      { id:'i18t4', label:'LeetCode: Word Break (#139)', done:false },
    ]},
  { day:19, phase:2, theme:'2D Dynamic Programming', tags:['DSA','Aptitude'],
    tasks:[
      { id:'i19t1', label:'LeetCode: Unique Paths (#62)', done:false },
      { id:'i19t2', label:'LeetCode: Longest Common Subsequence (#1143)', done:false },
      { id:'i19t3', label:'LeetCode: Edit Distance (#72)', done:false },
      { id:'i19t4', label:'Aptitude: 20 Logical + Verbal mixed', done:false },
    ]},
  { day:20, phase:2, theme:'DP — Knapsack & Partition', tags:['DSA'],
    tasks:[
      { id:'i20t1', label:'LeetCode: Coin Change (#322)', done:false },
      { id:'i20t2', label:'LeetCode: Partition Equal Subset Sum (#416)', done:false },
      { id:'i20t3', label:'LeetCode: Target Sum (#494)', done:false },
    ]},
  { day:21, phase:2, theme:'Week 3 DSA Revision', tags:['Revision'],
    tasks:[
      { id:'i21t1', label:'Re-solve 3 hardest graph/DP problems', done:false },
      { id:'i21t2', label:'Aptitude: 30-question full timed test', done:false },
      { id:'i21t3', label:'Create: Graphs + DP cheat-sheet', done:false },
    ]},
  { day:22, phase:2, theme:'Advanced Trees — Segment Tree', tags:['DSA'],
    tasks:[
      { id:'i22t1', label:'Segment Tree — implementation (range sum)', done:false },
      { id:'i22t2', label:'Range Minimum Query — implementation', done:false },
      { id:'i22t3', label:'LeetCode: Range Sum Query - Mutable (#307)', done:false },
    ]},
  { day:23, phase:2, theme:'String Algorithms', tags:['DSA'],
    tasks:[
      { id:'i23t1', label:'KMP Algorithm — implementation', done:false },
      { id:'i23t2', label:'LeetCode: Minimum Window Substring (#76)', done:false },
      { id:'i23t3', label:'LeetCode: Longest Repeating Character Replacement (#424)', done:false },
      { id:'i23t4', label:'Aptitude: 10 Vocabulary problems', done:false },
    ]},
  { day:24, phase:2, theme:'Divide & Conquer', tags:['DSA'],
    tasks:[
      { id:'i24t1', label:'Merge Sort — implement + explain complexity', done:false },
      { id:'i24t2', label:'LeetCode: Median of Two Sorted Arrays (#4)', done:false },
      { id:'i24t3', label:'LeetCode: Count Inversions in Array', done:false },
    ]},
  { day:25, phase:2, theme:'Mixed Hard Problems Set 1', tags:['DSA'],
    tasks:[
      { id:'i25t1', label:'LeetCode: Trapping Rain Water (#42)', done:false },
      { id:'i25t2', label:'LeetCode: N-Queens (#51)', done:false },
      { id:'i25t3', label:'LeetCode: Sliding Window Maximum (#239)', done:false },
      { id:'i25t4', label:'Aptitude: 10 Probability problems', done:false },
    ]},
  { day:26, phase:2, theme:'Mixed Hard Problems Set 2', tags:['DSA'],
    tasks:[
      { id:'i26t1', label:'LeetCode: Word Ladder II (#126)', done:false },
      { id:'i26t2', label:'LeetCode: Serialize & Deserialize BST (#449)', done:false },
      { id:'i26t3', label:'LeetCode: Largest Rectangle in Histogram (#84)', done:false },
    ]},
  { day:27, phase:2, theme:'Company Tagged Problems', tags:['DSA','Mock Test'],
    tasks:[
      { id:'i27t1', label:'Solve 3 Google-tagged Medium/Hard problems', done:false },
      { id:'i27t2', label:'Solve 2 Amazon-tagged Medium problems', done:false },
      { id:'i27t3', label:'Aptitude: 20-question timed test', done:false },
    ]},
  { day:28, phase:2, theme:'Phase 2 Mock Test', tags:['Mock Test'],
    tasks:[
      { id:'i28t1', label:'Full 2-hour DSA mock — 5 mixed problems', done:false },
      { id:'i28t2', label:'Aptitude: 35-question full timed test', done:false },
      { id:'i28t3', label:'Identify remaining weak DSA areas', done:false },
    ]},

  // ── PHASE 3: CS Fundamentals (Days 29-35) ────────────────────────────────
  { day:29, phase:3, theme:'OS — Complete Revision', tags:['CS'],
    tasks:[
      { id:'i29t1', label:'OS: Process, Thread, Scheduling (all algorithms)', done:false },
      { id:'i29t2', label:'OS: Virtual Memory, Page Replacement, Deadlock', done:false },
      { id:'i29t3', label:'Solve 30 OS interview questions', done:false },
    ]},
  { day:30, phase:3, theme:'DBMS — Complete Revision', tags:['CS'],
    tasks:[
      { id:'i30t1', label:'DBMS: Normalization, SQL Joins, ACID, Transactions', done:false },
      { id:'i30t2', label:'SQL Practice: 20 advanced query problems', done:false },
      { id:'i30t3', label:'Solve 25 DBMS interview questions', done:false },
    ]},
  { day:31, phase:3, theme:'CN + OOP', tags:['CS','Aptitude'],
    tasks:[
      { id:'i31t1', label:'CN: OSI Model, TCP/IP, DNS, HTTP, SSL/TLS', done:false },
      { id:'i31t2', label:'OOP: SOLID Principles, Design Patterns', done:false },
      { id:'i31t3', label:'Aptitude: 20 mixed timed test', done:false },
    ]},
  { day:32, phase:3, theme:'CS Theory Full Revision', tags:['CS','Revision'],
    tasks:[
      { id:'i32t1', label:'30 OS rapid-fire Q&A', done:false },
      { id:'i32t2', label:'25 DBMS rapid-fire Q&A', done:false },
      { id:'i32t3', label:'20 CN + OOP rapid-fire Q&A', done:false },
    ]},
  { day:33, phase:3, theme:'Resume + Projects', tags:['Resume','Projects'],
    tasks:[
      { id:'i33t1', label:'Resume: Final polish, ATS check', done:false },
      { id:'i33t2', label:'Projects: 2-min pitch preparation', done:false },
      { id:'i33t3', label:'LinkedIn: Update profile, headline & skills', done:false },
    ]},
  { day:34, phase:3, theme:'HR Prep + Behavioral', tags:['Resume'],
    tasks:[
      { id:'i34t1', label:'Prepare STAR answers for top 10 HR questions', done:false },
      { id:'i34t2', label:'Prepare 2-min self introduction', done:false },
      { id:'i34t3', label:'Research company culture & values', done:false },
    ]},
  { day:35, phase:3, theme:'CS Fundamentals Mock', tags:['Mock Test'],
    tasks:[
      { id:'i35t1', label:'Timed: 20 OS + 15 DBMS + 15 CN questions', done:false },
      { id:'i35t2', label:'Aptitude: 35-question full timed test', done:false },
    ]},

  // ── PHASE 4: System Design (Days 36-40) ──────────────────────────────────
  { day:36, phase:4, theme:'System Design Fundamentals', tags:['System Design'],
    tasks:[
      { id:'i36t1', label:'SD: Scalability, Load Balancer, CDN, Caching', done:false },
      { id:'i36t2', label:'SD: CAP Theorem, Consistent Hashing', done:false },
      { id:'i36t3', label:'SD: Message Queues (Kafka/RabbitMQ basics)', done:false },
    ]},
  { day:37, phase:4, theme:'Design URL Shortener & Rate Limiter', tags:['System Design'],
    tasks:[
      { id:'i37t1', label:'Design URL Shortener (end-to-end walkthrough)', done:false },
      { id:'i37t2', label:'Design Rate Limiter (Token Bucket algorithm)', done:false },
      { id:'i37t3', label:'Study: Database sharding, replication', done:false },
    ]},
  { day:38, phase:4, theme:'Design Chat App & Notification System', tags:['System Design'],
    tasks:[
      { id:'i38t1', label:'Design Real-Time Chat (WhatsApp style)', done:false },
      { id:'i38t2', label:'Design Push Notification System', done:false },
      { id:'i38t3', label:'Study: WebSockets, Long Polling', done:false },
    ]},
  { day:39, phase:4, theme:'Design YouTube & Google Drive', tags:['System Design'],
    tasks:[
      { id:'i39t1', label:'Design YouTube / Video Streaming', done:false },
      { id:'i39t2', label:'Design Google Drive / File Storage', done:false },
      { id:'i39t3', label:'LLD: Design Parking Lot', done:false },
    ]},
  { day:40, phase:4, theme:'System Design Revision & LLD', tags:['System Design','Revision'],
    tasks:[
      { id:'i40t1', label:'LLD: Design BookMyShow', done:false },
      { id:'i40t2', label:'Answer 10 system design questions verbally', done:false },
      { id:'i40t3', label:'Draw architecture diagrams for 2 past designs', done:false },
    ]},

  // ── PHASE 5: Mock & Final Revision (Days 41-45) ───────────────────────────
  { day:41, phase:5, theme:'Full Mock — Amazon', tags:['Mock Test'],
    tasks:[
      { id:'i41t1', label:'4 Amazon-tagged LeetCode problems (timed)', done:false },
      { id:'i41t2', label:'Practice Leadership Principle answers (STAR)', done:false },
      { id:'i41t3', label:'Aptitude: 30-question timed test', done:false },
    ]},
  { day:42, phase:5, theme:'Full Mock — Google / Microsoft', tags:['Mock Test'],
    tasks:[
      { id:'i42t1', label:'4 Google-tagged Hard problems (timed)', done:false },
      { id:'i42t2', label:'System Design: Design Google Search', done:false },
      { id:'i42t3', label:'CS Theory: 25 rapid-fire questions', done:false },
    ]},
  { day:43, phase:5, theme:'Aptitude + HR Full Drill', tags:['Aptitude','Resume'],
    tasks:[
      { id:'i43t1', label:'Aptitude: 40-question full-length mock test', done:false },
      { id:'i43t2', label:'Record yourself answering 5 HR questions', done:false },
      { id:'i43t3', label:'Final resume review', done:false },
    ]},
  { day:44, phase:5, theme:'Final Revision Day', tags:['Revision'],
    tasks:[
      { id:'i44t1', label:'Revisit 8 hardest problems faced this month', done:false },
      { id:'i44t2', label:'Read all cheat-sheets (OS/DBMS/CN/DS)', done:false },
      { id:'i44t3', label:'Finalize: self intro + project pitches', done:false },
    ]},
  { day:45, phase:5, theme:'Final Mock + Confidence Day 🚀', tags:['Mock Test'],
    tasks:[
      { id:'i45t1', label:'Full 3-hour mock: DSA + Aptitude + CS Theory', done:false },
      { id:'i45t2', label:'Review final weak areas', done:false },
      { id:'i45t3', label:'You are READY. Believe in yourself! 🚀', done:false },
    ]},
];

// ─────────────────────────────────────────────────────────────────────────────
// ██████████████████████████  ADVANCED PLAN (30 DAYS)  ████████████████████████
// ─────────────────────────────────────────────────────────────────────────────
export const planAdvanced = [
  // ── PHASE 1: Hard DSA Sprint (Days 1-10) ─────────────────────────────────
  { day:1, phase:1, theme:'Hard Arrays & Two Pointers', tags:['DSA'],
    tasks:[
      { id:'a1t1', label:'LeetCode: Trapping Rain Water (#42)', done:false },
      { id:'a1t2', label:'LeetCode: Median of Two Sorted Arrays (#4)', done:false },
      { id:'a1t3', label:'LeetCode: Sliding Window Maximum (#239)', done:false },
      { id:'a1t4', label:'LeetCode: Largest Rectangle in Histogram (#84)', done:false },
    ]},
  { day:2, phase:1, theme:'Hard Graphs — BFS/DFS/Union Find', tags:['DSA'],
    tasks:[
      { id:'a2t1', label:'LeetCode: Word Ladder II (#126)', done:false },
      { id:'a2t2', label:'LeetCode: Alien Dictionary (#269)', done:false },
      { id:'a2t3', label:'LeetCode: Minimum Cost to Connect Ropes', done:false },
      { id:'a2t4', label:'LeetCode: Swim in Rising Water (#778)', done:false },
    ]},
  { day:3, phase:1, theme:'Hard DP — Classic Patterns', tags:['DSA'],
    tasks:[
      { id:'a3t1', label:'LeetCode: Edit Distance (#72)', done:false },
      { id:'a3t2', label:'LeetCode: Distinct Subsequences (#115)', done:false },
      { id:'a3t3', label:'LeetCode: Burst Balloons (#312)', done:false },
      { id:'a3t4', label:'LeetCode: Strange Printer (#664)', done:false },
    ]},
  { day:4, phase:1, theme:'Hard DP — Interval & Knapsack', tags:['DSA'],
    tasks:[
      { id:'a4t1', label:'LeetCode: Maximum Profit in Job Scheduling (#1235)', done:false },
      { id:'a4t2', label:'LeetCode: Minimum Number of Refueling Stops (#871)', done:false },
      { id:'a4t3', label:'LeetCode: Super Egg Drop (#887)', done:false },
    ]},
  { day:5, phase:1, theme:'Hard Trees & Segment Trees', tags:['DSA'],
    tasks:[
      { id:'a5t1', label:'LeetCode: Serialize & Deserialize BT (#297)', done:false },
      { id:'a5t2', label:'LeetCode: Binary Tree Maximum Path Sum (#124)', done:false },
      { id:'a5t3', label:'Segment Tree with Lazy Propagation — implement', done:false },
      { id:'a5t4', label:'LeetCode: Count of Range Sum (#327)', done:false },
    ]},
  { day:6, phase:1, theme:'Hard Strings & KMP', tags:['DSA'],
    tasks:[
      { id:'a6t1', label:'KMP Algorithm — implement from scratch', done:false },
      { id:'a6t2', label:'Z-Algorithm — implement from scratch', done:false },
      { id:'a6t3', label:'LeetCode: Minimum Window Substring (#76)', done:false },
      { id:'a6t4', label:'LeetCode: Wildcard Matching (#44)', done:false },
    ]},
  { day:7, phase:1, theme:'Hard Backtracking & Bit Manipulation', tags:['DSA'],
    tasks:[
      { id:'a7t1', label:'LeetCode: N-Queens (#51)', done:false },
      { id:'a7t2', label:'LeetCode: Sudoku Solver (#37)', done:false },
      { id:'a7t3', label:'LeetCode: Single Number III (#260)', done:false },
      { id:'a7t4', label:'LeetCode: Maximum XOR of Two Numbers (#421)', done:false },
    ]},
  { day:8, phase:1, theme:'Day 1 Mock (FAANG Style)', tags:['Mock Test'],
    tasks:[
      { id:'a8t1', label:'Solve 2 Google Hard problems (45 min each)', done:false },
      { id:'a8t2', label:'Solve 2 Amazon Hard problems (45 min each)', done:false },
      { id:'a8t3', label:'Review + optimize all solutions (time/space)', done:false },
    ]},
  { day:9, phase:1, theme:'Concurrency & Advanced DS', tags:['DSA'],
    tasks:[
      { id:'a9t1', label:'LeetCode: LFU Cache (#460)', done:false },
      { id:'a9t2', label:'LeetCode: Design Twitter (#355)', done:false },
      { id:'a9t3', label:'LeetCode: Design In-Memory File System (#588)', done:false },
    ]},
  { day:10, phase:1, theme:'Competitive Math & Number Theory', tags:['DSA'],
    tasks:[
      { id:'a10t1', label:'Sieve of Eratosthenes — implement', done:false },
      { id:'a10t2', label:'Modular Exponentiation — implement', done:false },
      { id:'a10t3', label:'LeetCode: Ugly Number II (#264)', done:false },
      { id:'a10t4', label:'LeetCode: Super Pow (#372)', done:false },
    ]},

  // ── PHASE 2: System Design Deep Dive (Days 11-18) ─────────────────────────
  { day:11, phase:2, theme:'SD Fundamentals Deep Dive', tags:['System Design'],
    tasks:[
      { id:'a11t1', label:'Consistent Hashing — detailed walkthrough', done:false },
      { id:'a11t2', label:'Database: Sharding, Replication, CAP Theorem', done:false },
      { id:'a11t3', label:'Kafka internals — partitions, offsets, consumer groups', done:false },
    ]},
  { day:12, phase:2, theme:'Design Google Search & Maps', tags:['System Design'],
    tasks:[
      { id:'a12t1', label:'Design Google Search (web crawler + indexing)', done:false },
      { id:'a12t2', label:'Design Google Maps (graph + routing)', done:false },
      { id:'a12t3', label:'Study: Inverted Index, MapReduce', done:false },
    ]},
  { day:13, phase:2, theme:'Design Twitter & Instagram', tags:['System Design'],
    tasks:[
      { id:'a13t1', label:'Design Twitter (fan-out, timeline generation)', done:false },
      { id:'a13t2', label:'Design Instagram Feed', done:false },
      { id:'a13t3', label:'Study: News Feed ranking algorithms', done:false },
    ]},
  { day:14, phase:2, theme:'Design Uber & Airbnb', tags:['System Design'],
    tasks:[
      { id:'a14t1', label:'Design Uber (geospatial matching, surge pricing)', done:false },
      { id:'a14t2', label:'Design Airbnb (search, booking, payment)', done:false },
      { id:'a14t3', label:'Study: Geospatial indexing (QuadTree, GeoHash)', done:false },
    ]},
  { day:15, phase:2, theme:'Design Distributed Systems', tags:['System Design'],
    tasks:[
      { id:'a15t1', label:'Raft Consensus Algorithm — understand', done:false },
      { id:'a15t2', label:'Two-Phase Commit vs Saga Pattern', done:false },
      { id:'a15t3', label:'Design Distributed Transaction System', done:false },
    ]},
  { day:16, phase:2, theme:'Design Payment System & Ticketmaster', tags:['System Design'],
    tasks:[
      { id:'a16t1', label:'Design Payment System (Stripe/Paytm style)', done:false },
      { id:'a16t2', label:'Design Ticketmaster (high concurrency, seats)', done:false },
      { id:'a16t3', label:'Study: Idempotency, exactly-once delivery', done:false },
    ]},
  { day:17, phase:2, theme:'LLD — Object-Oriented Design', tags:['System Design'],
    tasks:[
      { id:'a17t1', label:'LLD: Design Chess Game (full OOP)', done:false },
      { id:'a17t2', label:'LLD: Design Elevator System', done:false },
      { id:'a17t3', label:'LLD: Design ATM Machine', done:false },
    ]},
  { day:18, phase:2, theme:'SD Mock + Verbal Walkthrough', tags:['System Design','Mock Test'],
    tasks:[
      { id:'a18t1', label:'Verbally explain 2 system designs end-to-end', done:false },
      { id:'a18t2', label:'Draw clean architecture diagrams for 3 systems', done:false },
      { id:'a18t3', label:'Answer 15 system design interview questions', done:false },
    ]},

  // ── PHASE 3: CS Theory & LLD (Days 19-22) ────────────────────────────────
  { day:19, phase:3, theme:'OS + DBMS Deep Questions', tags:['CS'],
    tasks:[
      { id:'a19t1', label:'OS: 30 advanced interview questions (rapid fire)', done:false },
      { id:'a19t2', label:'DBMS: 25 advanced questions + SQL hard queries', done:false },
    ]},
  { day:20, phase:3, theme:'CN + OOP + Design Patterns', tags:['CS'],
    tasks:[
      { id:'a20t1', label:'CN: 20 advanced networking questions', done:false },
      { id:'a20t2', label:'Design Patterns: Observer, Strategy, Decorator, Command', done:false },
      { id:'a20t3', label:'Implement 2 design patterns in code', done:false },
    ]},
  { day:21, phase:3, theme:'Resume, Projects & Behavioral', tags:['Resume','Projects'],
    tasks:[
      { id:'a21t1', label:'Final resume polish — FAANG standard check', done:false },
      { id:'a21t2', label:'Projects: Deep-dive explanation (10 questions per project)', done:false },
      { id:'a21t3', label:'Prepare STAR answers for 10 behavioral questions', done:false },
    ]},
  { day:22, phase:3, theme:'CS Theory Full Mock', tags:['Mock Test'],
    tasks:[
      { id:'a22t1', label:'Timed: 25 OS + 20 DBMS + 15 CN + 10 OOP', done:false },
      { id:'a22t2', label:'Aptitude: 30-question full test', done:false },
    ]},

  // ── PHASE 4: Company Mock Sprints (Days 23-30) ────────────────────────────
  { day:23, phase:4, theme:'Google Mock Interview Day', tags:['Mock Test'],
    tasks:[
      { id:'a23t1', label:'Google Round 1: 2 Hard DSA (90 min)', done:false },
      { id:'a23t2', label:'Google Round 2: System Design — Design Google Docs', done:false },
      { id:'a23t3', label:'Google Round 3: Behavioral + Googleyness', done:false },
    ]},
  { day:24, phase:4, theme:'Amazon Mock Interview Day', tags:['Mock Test'],
    tasks:[
      { id:'a24t1', label:'Amazon OA: 2 Hard DSA problems (timed)', done:false },
      { id:'a24t2', label:'Amazon Virtual: Leadership Principles — 5 STAR stories', done:false },
      { id:'a24t3', label:'Amazon SD: Design Amazon Warehouse System', done:false },
    ]},
  { day:25, phase:4, theme:'Meta / Microsoft Mock Interview Day', tags:['Mock Test'],
    tasks:[
      { id:'a25t1', label:'Meta: 3 Hard DSA — Graphs + Trees + DP (90 min)', done:false },
      { id:'a25t2', label:'Microsoft: 2 Hard DSA + 1 LLD problem', done:false },
      { id:'a25t3', label:'Review all errors — optimize solutions', done:false },
    ]},
  { day:26, phase:4, theme:'Aptitude + HR Full Drill', tags:['Aptitude','Resume'],
    tasks:[
      { id:'a26t1', label:'Aptitude: 40-question full FAANG-style mock', done:false },
      { id:'a26t2', label:'HR: Record & review 5 behavioral questions', done:false },
      { id:'a26t3', label:'Practice whiteboard coding (explain aloud)', done:false },
    ]},
  { day:27, phase:4, theme:'Startup / Fintech Mock', tags:['Mock Test'],
    tasks:[
      { id:'a27t1', label:'Startup Round: 4 Medium/Hard mixed problems', done:false },
      { id:'a27t2', label:'Fintech SD: Design a Fraud Detection System', done:false },
      { id:'a27t3', label:'Solve 2 probability/brain-teaser questions', done:false },
    ]},
  { day:28, phase:4, theme:'Final DSA Blitz', tags:['DSA','Revision'],
    tasks:[
      { id:'a28t1', label:'Revisit 5 hardest problems from Phase 1', done:false },
      { id:'a28t2', label:'Solve 3 new Hard problems from company tags', done:false },
      { id:'a28t3', label:'Read all cheat-sheets (DS + CS theory)', done:false },
    ]},
  { day:29, phase:4, theme:'Full Company Grand Mock', tags:['Mock Test'],
    tasks:[
      { id:'a29t1', label:'Grand Mock: 3 Hard DSA + 1 SD + 20 CS Theory', done:false },
      { id:'a29t2', label:'Aptitude: 40-question full timed test', done:false },
      { id:'a29t3', label:'Final review of all project explanations', done:false },
    ]},
  { day:30, phase:4, theme:'Final Day — You Are Elite! 🔥', tags:['Revision'],
    tasks:[
      { id:'a30t1', label:'Quick scan: top 10 trickiest problems', done:false },
      { id:'a30t2', label:'Read system design cheat-sheet', done:false },
      { id:'a30t3', label:'You\'ve put in the work. Go CRUSH it! 🔥', done:false },
    ]},
];
