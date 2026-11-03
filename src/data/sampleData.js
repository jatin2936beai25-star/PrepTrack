export const dsaCategories = [
  {
    id: 'arrays',
    name: 'Arrays & Hashing',
    staticSolved: 1,
    staticTotal: 5,
    staticPct: 20,
    topics: [
      { id: 'a1', num: 1, label: 'Two Sum', difficulty: 'Basic', tags: ['Arrays', 'Hash Table'], company: 'Amazon', isPotd: false, done: true },
      { id: 'a2', num: 12, label: 'Best Time to Buy and Sell Stock', difficulty: 'Basic', tags: ['Arrays', 'Two Pointers'], company: 'Google', isPotd: false, done: false },
      { id: 'a3', num: 15, label: 'Contains Duplicate', difficulty: 'Basic', tags: ['Arrays', 'Hash Set'], company: 'Microsoft', isPotd: false, done: false },
      { id: 'a4', num: 28, label: 'Product of Array Except Self', difficulty: 'Core', tags: ['Arrays', 'Prefix Sum'], company: 'Meta', isPotd: false, done: false },
      { id: 'a5', num: 34, label: 'Top K Frequent Elements', difficulty: 'Core', tags: ['Hash Table', 'Heap'], company: 'Amazon', isPotd: false, done: false },
    ],
  },
  {
    id: 'binary-search',
    name: 'Binary Search',
    staticSolved: 0,
    staticTotal: 3,
    staticPct: 0,
    topics: [
      { id: 'bs1', num: 2, label: 'Search X in sorted array', difficulty: 'Basic', tags: ['Binary Search', 'Arrays'], company: 'Google', isPotd: false, done: false },
      { id: 'bs2', num: 33, label: 'Search in Rotated Sorted Array', difficulty: 'Core', tags: ['Binary Search'], company: 'Microsoft', isPotd: false, done: false },
      { id: 'bs3', num: 153, label: 'Find Minimum in Rotated Array', difficulty: 'Core', tags: ['Binary Search'], company: 'Amazon', isPotd: false, done: false },
    ],
  },
  {
    id: 'linked-lists',
    name: 'Linked Lists',
    staticSolved: 0,
    staticTotal: 4,
    staticPct: 0,
    topics: [
      { id: 'll1', num: 3, label: 'Reverse a LL', difficulty: 'Core', tags: ['Linked List'], company: 'Amazon', isPotd: false, done: false },
      { id: 'll2', num: 21, label: 'Merge Two Sorted Lists', difficulty: 'Basic', tags: ['Linked List', 'Two Pointers'], company: 'Microsoft', isPotd: false, done: false },
      { id: 'll3', num: 141, label: 'Linked List Cycle', difficulty: 'Basic', tags: ['Linked List', 'Two Pointers'], company: 'Bloomberg', isPotd: false, done: false },
      { id: 'll4', num: 19, label: 'Remove Nth Node From End', difficulty: 'Core', tags: ['Linked List', 'Fast-Slow'], company: 'Meta', isPotd: false, done: false },
    ],
  },
  {
    id: 'trees',
    name: 'Trees & BST',
    staticSolved: 0,
    staticTotal: 5,
    staticPct: 0,
    topics: [
      { id: 't1', num: 4, label: 'Level Order Traversal', difficulty: 'Core', tags: ['Binary Trees', 'BFS'], company: 'Amazon', isPotd: false, done: false },
      { id: 't2', num: 226, label: 'Invert Binary Tree', difficulty: 'Basic', tags: ['Binary Trees', 'Recursion'], company: 'Google', isPotd: false, done: false },
      { id: 't3', num: 104, label: 'Maximum Depth of Binary Tree', difficulty: 'Basic', tags: ['Binary Trees', 'DFS'], company: 'Apple', isPotd: false, done: false },
      { id: 't4', num: 98, label: 'Validate BST', difficulty: 'Core', tags: ['Binary Trees', 'BST'], company: 'Meta', isPotd: false, done: false },
      { id: 't5', num: 236, label: 'Lowest Common Ancestor', difficulty: 'Core', tags: ['Binary Trees', 'DFS'], company: 'Microsoft', isPotd: false, done: false },
    ],
  },
  {
    id: 'graphs',
    name: 'Graphs',
    staticSolved: 0,
    staticTotal: 5,
    staticPct: 0,
    topics: [
      { id: 'g1', num: 47, label: 'Clone Graph', difficulty: 'Core', tags: ['Graphs', 'BFS/DFS'], company: 'Meta', isPotd: true, done: false },
      { id: 'g2', num: 5, label: 'Number of islands', difficulty: 'Core', tags: ['Graphs', 'Matrix'], company: 'Bloomberg', isPotd: false, done: false },
      { id: 'g3', num: 207, label: 'Course Schedule', difficulty: 'Core', tags: ['Graphs', 'Topological Sort'], company: 'Google', isPotd: false, done: false },
      { id: 'g4', num: 417, label: 'Pacific Atlantic Water Flow', difficulty: 'Core', tags: ['Graphs', 'DFS'], company: 'Amazon', isPotd: false, done: false },
      { id: 'g5', num: 743, label: 'Network Delay Time', difficulty: 'Pro', tags: ['Graphs', 'Dijkstra'], company: 'Microsoft', isPotd: false, done: false },
    ],
  },
  {
    id: 'dynamic-programming',
    name: 'Dynamic Programming',
    staticSolved: 0,
    staticTotal: 5,
    staticPct: 0,
    topics: [
      { id: 'dp1', num: 7, label: 'Climbing stairs', difficulty: 'Core', tags: ['Dynamic Programming', 'Math'], company: 'Adobe', isPotd: false, done: false },
      { id: 'dp2', num: 198, label: 'House Robber', difficulty: 'Core', tags: ['Dynamic Programming'], company: 'Microsoft', isPotd: false, done: false },
      { id: 'dp3', num: 322, label: 'Coin Change', difficulty: 'Core', tags: ['Dynamic Programming', 'BFS'], company: 'Amazon', isPotd: false, done: false },
      { id: 'dp4', num: 1143, label: 'Longest Common Subsequence', difficulty: 'Core', tags: ['Dynamic Programming'], company: 'Google', isPotd: false, done: false },
      { id: 'dp5', num: 8, label: 'Trapping Rainwater', difficulty: 'Pro', tags: ['Stack & Queue', 'Two Pointers'], company: 'Google', isPotd: false, done: false },
    ],
  },
  {
    id: 'recursion-backtracking',
    name: 'Recursion & Backtracking',
    staticSolved: 0,
    staticTotal: 3,
    staticPct: 0,
    topics: [
      { id: 'rec1', num: 6, label: 'Subsets I', difficulty: 'Core', tags: ['Recursion', 'Backtracking'], company: 'Meta', isPotd: false, done: false },
      { id: 'rec2', num: 46, label: 'Permutations', difficulty: 'Core', tags: ['Backtracking'], company: 'Microsoft', isPotd: false, done: false },
      { id: 'rec3', num: 51, label: 'N-Queens', difficulty: 'Pro', tags: ['Backtracking', 'Hard'], company: 'Amazon', isPotd: false, done: false },
    ],
  },
];

export const aptitudeSections = [
  {
    id: 'quantitative',
    name: 'Quantitative Aptitude',
    staticSolved: 2,
    staticTotal: 5,
    staticPct: 40,
    topics: [
      { id: 'q1', label: 'Time, Speed and Distance', done: true },
      { id: 'q2', label: 'Work and Time', done: true },
      { id: 'q3', label: 'Profit, Loss and Discount', done: false },
      { id: 'q4', label: 'Percentages and Ratios', done: false },
      { id: 'q5', label: 'Permutations and Combinations', done: false },
    ],
  },
  {
    id: 'logical',
    name: 'Logical Reasoning',
    staticSolved: 1,
    staticTotal: 4,
    staticPct: 25,
    topics: [
      { id: 'l1', label: 'Blood Relations', done: true },
      { id: 'l2', label: 'Seating Arrangements', done: false },
      { id: 'l3', label: 'Syllogisms', done: false },
      { id: 'l4', label: 'Coding-Decoding', done: false },
    ],
  },
  {
    id: 'verbal',
    name: 'Verbal Ability',
    staticSolved: 1,
    staticTotal: 4,
    staticPct: 25,
    topics: [
      { id: 'v1', label: 'Reading Comprehension', done: true },
      { id: 'v2', label: 'Sentence Correction', done: false },
      { id: 'v3', label: 'Para Jumbles', done: false },
      { id: 'v4', label: 'Vocabulary & Idioms', done: false },
    ],
  },
];

export const dailyGoals = [
  { id: 'g1', label: 'Solve 2 DSA questions on LeetCode', category: 'DSA', priority: 'High', done: false },
  { id: 'g2', label: 'Read one System Design chapter', category: 'Core CS', priority: 'Medium', done: true },
  { id: 'g3', label: 'Practice 10 aptitude questions', category: 'Aptitude', priority: 'Medium', done: false },
  { id: 'g4', label: 'Revise Database normalization rules', category: 'Core CS', priority: 'Low', done: false },
];

export const streak = {
  current: 7,
  longest: 14,
  activity: {
    '2026-08-19': 3,
    '2026-08-20': 5,
    '2026-08-21': 2,
    '2026-08-22': 4,
    '2026-08-23': 0,
    '2026-08-24': 6,
    '2026-08-25': 4,
    '2026-08-26': 1,
  },
};
