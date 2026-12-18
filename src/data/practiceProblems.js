export const SUPPORTED_LANGUAGES = [
  { id: 'javascript', label: 'JavaScript', pistonLang: 'javascript', pistonVersion: '18.15.0', monacoLang: 'javascript' },
  { id: 'python', label: 'Python 3', pistonLang: 'python', pistonVersion: '3.10.0', monacoLang: 'python' },
  { id: 'cpp', label: 'C++', pistonLang: 'c++', pistonVersion: '10.2.0', monacoLang: 'cpp' },
  { id: 'java', label: 'Java', pistonLang: 'java', pistonVersion: '15.0.2', monacoLang: 'java' },
];

const CPP_HEADERS = `#include <iostream>
#include <vector>
#include <string>
#include <unordered_map>
#include <unordered_set>
#include <map>
#include <set>
#include <stack>
#include <queue>
#include <deque>
#include <algorithm>
#include <climits>
#include <cmath>
#include <numeric>
#include <sstream>
using namespace std;`;

function wrapPythonCases(userCode, cases, callExpr, checkExpr = 'res == c["expected"]') {
  const serializedCases = JSON.stringify(
    cases.map((c) => ({ id: c.id, args: c.args, expected: c.expected }))
  );
  return `${userCode}

import json
sol = Solution()
cases = json.loads(${JSON.stringify(serializedCases)})
for c in cases:
    try:
        res = ${callExpr}
        ok = bool(${checkExpr})
        print(f"\\n__PT_RES__:{c['id']}:{1 if ok else 0}:{json.dumps(res)}", flush=True)
    except Exception as e:
        print(f"\\n__PT_RES__:{c['id']}:0:RuntimeError: {e}", flush=True)
`;
}

function wrapCppMain(userCode, caseBlocks) {
  return `${CPP_HEADERS}

${userCode}

int main() {
    Solution sol;
    ${caseBlocks}
    return 0;
}`;
}

function wrapJavaMain(userCode, caseBlocks) {
  return `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Solution sol = new Solution();
        ${caseBlocks}
    }
}

${userCode}`;
}

export const practiceProblems = [
  {
    id: 'two-sum',
    dsaTopicId: 'a1',
    num: 1,
    title: 'Two Sum',
    difficulty: 'Basic',
    acceptance: '53.4%',
    companies: ['Amazon', 'Google', 'Meta', 'Microsoft'],
    tags: ['Arrays', 'Hash Table'],
    description:
      'Given an array of integers `nums` and an integer `target`, return indices (0-indexed) of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have **exactly one solution**, and you may not use the same element twice.\n\nYou can return the answer in any order.',
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Only one valid answer exists.',
    ],
    hints: [
      'A brute-force approach checks every pair (i, j) in O(n²) time.',
      'Use a hash map to store each value’s index as you iterate, checking if (target - nums[i]) already exists in O(n) time.',
    ],
    solutionOverview:
      'Store visited numbers and their indices in a Hash Map. For each element `x = nums[i]`, check if `target - x` is already in the map. If found, return `[map[target - x], i]`. Time: O(n), Space: O(n).',
    examples: [
      {
        input: 'nums = [2, 7, 11, 15], target = 9',
        output: '[0, 1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].',
      },
      {
        input: 'nums = [3, 2, 4], target = 6',
        output: '[1, 2]',
        explanation: 'nums[1] + nums[2] = 2 + 4 = 6.',
      },
    ],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
  // Write your code here
  
}`,
      python: `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        # Write your code here
        pass`,
      cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // Write your code here
        
    }
};`,
      java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your code here
        return new int[]{};
    }
}`,
    },
    testCases: [
      { id: 1, inputDisplay: 'nums = [2, 7, 11, 15], target = 9', expectedDisplay: '[0, 1]', args: [[2, 7, 11, 15], 9], expected: [0, 1], isHidden: false },
      { id: 2, inputDisplay: 'nums = [3, 2, 4], target = 6', expectedDisplay: '[1, 2]', args: [[3, 2, 4], 6], expected: [1, 2], isHidden: false },
      { id: 3, inputDisplay: 'nums = [3, 3], target = 6', expectedDisplay: '[0, 1]', args: [[3, 3], 6], expected: [0, 1], isHidden: true },
      { id: 4, inputDisplay: 'nums = [-1, -2, -3, -4, -5], target = -8', expectedDisplay: '[2, 4]', args: [[-1, -2, -3, -4, -5], -8], expected: [2, 4], isHidden: true },
    ],
    jsEntry: 'twoSum',
    normalizeOrder: true,
    buildPythonHarness: (userCode, cases) =>
      wrapPythonCases(
        userCode,
        cases,
        'sol.twoSum(list(c["args"][0]), c["args"][1])',
        'isinstance(res, list) and sorted(res) == sorted(c["expected"])'
      ),
    buildCppHarness: (userCode, cases) =>
      wrapCppMain(
        userCode,
        cases
          .map((c) => {
            const arr = `{${c.args[0].join(', ')}}`;
            const exp = `{${c.expected.join(', ')}}`;
            return `{
        vector<int> nums = ${arr};
        vector<int> res = sol.twoSum(nums, ${c.args[1]});
        vector<int> got = res;
        vector<int> exp = ${exp};
        sort(got.begin(), got.end());
        sort(exp.begin(), exp.end());
        bool ok = (got == exp);
        cout << "\\n__PT_RES__:${c.id}:" << (ok ? 1 : 0) << ":[";
        for (size_t i = 0; i < res.size(); i++) cout << res[i] << (i + 1 < res.size() ? "," : "");
        cout << "]" << endl;
    }`;
          })
          .join('\n    ')
      ),
    buildJavaHarness: (userCode, cases) =>
      wrapJavaMain(
        userCode,
        cases
          .map((c) => {
            const arr = `new int[]{${c.args[0].join(', ')}}`;
            const exp = `new int[]{${c.expected.join(', ')}}`;
            return `try {
            int[] res = sol.twoSum(${arr}, ${c.args[1]});
            if (res == null) {
                System.out.println("\\n__PT_RES__:${c.id}:0:null");
            } else {
                int[] got = res.clone();
                int[] exp = ${exp};
                Arrays.sort(got);
                Arrays.sort(exp);
                boolean ok = Arrays.equals(got, exp);
                System.out.println("\\n__PT_RES__:${c.id}:" + (ok ? 1 : 0) + ":" + Arrays.toString(res).replace(" ", ""));
            }
        } catch (Exception e) {
            System.out.println("\\n__PT_RES__:${c.id}:0:RuntimeException: " + e.getMessage());
        }`;
          })
          .join('\n        ')
      ),
  },

  {
    id: 'valid-parentheses',
    dsaTopicId: null,
    num: 20,
    title: 'Valid Parentheses',
    difficulty: 'Basic',
    acceptance: '41.2%',
    companies: ['Meta', 'Bloomberg', 'Amazon'],
    tags: ['Stack', 'String'],
    description:
      'Given a string `s` containing just the characters `(`, `)`, `{`, `}`, `[` and `]`, determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.',
    constraints: [
      '1 <= s.length <= 10^4',
      "s consists of parentheses only '()[]{}'.",
    ],
    hints: [
      'Use a stack to keep track of opening brackets.',
      'Whenever you encounter a closing bracket, check if the top of the stack holds its matching opening bracket.',
    ],
    solutionOverview:
      'Push opening brackets onto a stack. For each closing bracket, verify the stack is non-empty and the top matches. At the end, the stack must be empty. Time: O(n), Space: O(n).',
    examples: [
      { input: 's = "()"', output: 'true', explanation: 'Single matching pair.' },
      { input: 's = "()[]{}"', output: 'true', explanation: 'All brackets close in order.' },
      { input: 's = "(]"', output: 'false', explanation: 'Mismatched bracket types.' },
    ],
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @return {boolean}
 */
function isValid(s) {
  // Write your code here
  
}`,
      python: `class Solution:
    def isValid(self, s: str) -> bool:
        # Write your code here
        pass`,
      cpp: `class Solution {
public:
    bool isValid(string s) {
        // Write your code here
        
    }
};`,
      java: `class Solution {
    public boolean isValid(String s) {
        // Write your code here
        return false;
    }
}`,
    },
    testCases: [
      { id: 1, inputDisplay: 's = "()"', expectedDisplay: 'true', args: ['()'], expected: true, isHidden: false },
      { id: 2, inputDisplay: 's = "()[]{}"', expectedDisplay: 'true', args: ['()[]{}'], expected: true, isHidden: false },
      { id: 3, inputDisplay: 's = "(]"', expectedDisplay: 'false', args: ['(]'], expected: false, isHidden: true },
      { id: 4, inputDisplay: 's = "([{}])"', expectedDisplay: 'true', args: ['([{}])'], expected: true, isHidden: true },
    ],
    jsEntry: 'isValid',
    buildPythonHarness: (userCode, cases) =>
      wrapPythonCases(userCode, cases, 'sol.isValid(c["args"][0])'),
    buildCppHarness: (userCode, cases) =>
      wrapCppMain(
        userCode,
        cases
          .map(
            (c) => `{
        bool res = sol.isValid("${c.args[0]}");
        bool ok = (res == ${c.expected ? 'true' : 'false'});
        cout << "\\n__PT_RES__:${c.id}:" << (ok ? 1 : 0) << ":" << (res ? "true" : "false") << endl;
    }`
          )
          .join('\n    ')
      ),
    buildJavaHarness: (userCode, cases) =>
      wrapJavaMain(
        userCode,
        cases
          .map(
            (c) => `try {
            boolean res = sol.isValid("${c.args[0]}");
            boolean ok = (res == ${c.expected ? 'true' : 'false'});
            System.out.println("\\n__PT_RES__:${c.id}:" + (ok ? 1 : 0) + ":" + res);
        } catch (Exception e) {
            System.out.println("\\n__PT_RES__:${c.id}:0:RuntimeException: " + e.getMessage());
        }`
          )
          .join('\n        ')
      ),
  },

  {
    id: 'buy-sell-stock',
    dsaTopicId: 'a2',
    num: 121,
    title: 'Best Time to Buy and Sell Stock',
    difficulty: 'Basic',
    acceptance: '54.1%',
    companies: ['Google', 'Amazon', 'Microsoft'],
    tags: ['Arrays', 'Greedy'],
    description:
      'You are given an array `prices` where `prices[i]` is the price of a given stock on the `i`th day.\n\nYou want to maximize your profit by choosing a **single day** to buy one stock and choosing a **different day in the future** to sell that stock.\n\nReturn the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return `0`.',
    constraints: [
      '1 <= prices.length <= 10^5',
      '0 <= prices[i] <= 10^4',
    ],
    hints: [
      'Track the minimum price seen so far as you scan left to right.',
      'At each day, the best profit selling today is prices[i] - minPrice.',
    ],
    solutionOverview:
      'Maintain `minPrice = Infinity` and `maxProfit = 0`. Update `minPrice = min(minPrice, price)` and `maxProfit = max(maxProfit, price - minPrice)` in a single pass. Time: O(n), Space: O(1).',
    examples: [
      {
        input: 'prices = [7, 1, 5, 3, 6, 4]',
        output: '5',
        explanation: 'Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6 - 1 = 5.',
      },
      {
        input: 'prices = [7, 6, 4, 3, 1]',
        output: '0',
        explanation: 'No profitable transaction is possible, so max profit is 0.',
      },
    ],
    starterCode: {
      javascript: `/**
 * @param {number[]} prices
 * @return {number}
 */
function maxProfit(prices) {
  // Write your code here
  
}`,
      python: `class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        # Write your code here
        pass`,
      cpp: `class Solution {
public:
    int maxProfit(vector<int>& prices) {
        // Write your code here
        
    }
};`,
      java: `class Solution {
    public int maxProfit(int[] prices) {
        // Write your code here
        return 0;
    }
}`,
    },
    testCases: [
      { id: 1, inputDisplay: 'prices = [7, 1, 5, 3, 6, 4]', expectedDisplay: '5', args: [[7, 1, 5, 3, 6, 4]], expected: 5, isHidden: false },
      { id: 2, inputDisplay: 'prices = [7, 6, 4, 3, 1]', expectedDisplay: '0', args: [[7, 6, 4, 3, 1]], expected: 0, isHidden: false },
      { id: 3, inputDisplay: 'prices = [2, 4, 1]', expectedDisplay: '2', args: [[2, 4, 1]], expected: 2, isHidden: true },
      { id: 4, inputDisplay: 'prices = [1, 2]', expectedDisplay: '1', args: [[1, 2]], expected: 1, isHidden: true },
    ],
    jsEntry: 'maxProfit',
    buildPythonHarness: (userCode, cases) =>
      wrapPythonCases(userCode, cases, 'sol.maxProfit(list(c["args"][0]))'),
    buildCppHarness: (userCode, cases) =>
      wrapCppMain(
        userCode,
        cases
          .map(
            (c) => `{
        vector<int> prices = {${c.args[0].join(', ')}};
        int res = sol.maxProfit(prices);
        bool ok = (res == ${c.expected});
        cout << "\\n__PT_RES__:${c.id}:" << (ok ? 1 : 0) << ":" << res << endl;
    }`
          )
          .join('\n    ')
      ),
    buildJavaHarness: (userCode, cases) =>
      wrapJavaMain(
        userCode,
        cases
          .map(
            (c) => `try {
            int res = sol.maxProfit(new int[]{${c.args[0].join(', ')}});
            boolean ok = (res == ${c.expected});
            System.out.println("\\n__PT_RES__:${c.id}:" + (ok ? 1 : 0) + ":" + res);
        } catch (Exception e) {
            System.out.println("\\n__PT_RES__:${c.id}:0:RuntimeException: " + e.getMessage());
        }`
          )
          .join('\n        ')
      ),
  },

  {
    id: 'maximum-subarray',
    dsaTopicId: null,
    num: 53,
    title: 'Maximum Subarray',
    difficulty: 'Core',
    acceptance: '51.2%',
    companies: ['Microsoft', 'Amazon', 'LinkedIn'],
    tags: ['Arrays', 'Dynamic Programming'],
    description:
      'Given an integer array `nums`, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.\n\nA **subarray** is a contiguous part of an array.',
    constraints: [
      '1 <= nums.length <= 10^5',
      '-10^4 <= nums[i] <= 10^4',
    ],
    hints: [
      'If the running sum becomes negative, starting fresh from the current element is always better.',
      'This greedy DP pattern is known as Kadane’s Algorithm.',
    ],
    solutionOverview:
      'Kadane’s Algorithm: keep `curr = max(num, curr + num)` and `best = max(best, curr)`. Time: O(n), Space: O(1).',
    examples: [
      {
        input: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]',
        output: '6',
        explanation: 'The subarray [4, -1, 2, 1] has the largest sum 6.',
      },
      {
        input: 'nums = [1]',
        output: '1',
        explanation: 'Single element subarray [1] has sum 1.',
      },
    ],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
function maxSubArray(nums) {
  // Write your code here
  
}`,
      python: `class Solution:
    def maxSubArray(self, nums: list[int]) -> int:
        # Write your code here
        pass`,
      cpp: `class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        // Write your code here
        
    }
};`,
      java: `class Solution {
    public int maxSubArray(int[] nums) {
        // Write your code here
        return 0;
    }
}`,
    },
    testCases: [
      { id: 1, inputDisplay: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]', expectedDisplay: '6', args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6, isHidden: false },
      { id: 2, inputDisplay: 'nums = [1]', expectedDisplay: '1', args: [[1]], expected: 1, isHidden: false },
      { id: 3, inputDisplay: 'nums = [5, 4, -1, 7, 8]', expectedDisplay: '23', args: [[5, 4, -1, 7, 8]], expected: 23, isHidden: true },
      { id: 4, inputDisplay: 'nums = [-3, -2, -5]', expectedDisplay: '-2', args: [[-3, -2, -5]], expected: -2, isHidden: true },
    ],
    jsEntry: 'maxSubArray',
    buildPythonHarness: (userCode, cases) =>
      wrapPythonCases(userCode, cases, 'sol.maxSubArray(list(c["args"][0]))'),
    buildCppHarness: (userCode, cases) =>
      wrapCppMain(
        userCode,
        cases
          .map(
            (c) => `{
        vector<int> nums = {${c.args[0].join(', ')}};
        int res = sol.maxSubArray(nums);
        bool ok = (res == ${c.expected});
        cout << "\\n__PT_RES__:${c.id}:" << (ok ? 1 : 0) << ":" << res << endl;
    }`
          )
          .join('\n    ')
      ),
    buildJavaHarness: (userCode, cases) =>
      wrapJavaMain(
        userCode,
        cases
          .map(
            (c) => `try {
            int res = sol.maxSubArray(new int[]{${c.args[0].join(', ')}});
            boolean ok = (res == ${c.expected});
            System.out.println("\\n__PT_RES__:${c.id}:" + (ok ? 1 : 0) + ":" + res);
        } catch (Exception e) {
            System.out.println("\\n__PT_RES__:${c.id}:0:RuntimeException: " + e.getMessage());
        }`
          )
          .join('\n        ')
      ),
  },

  {
    id: 'binary-search',
    dsaTopicId: 'bs1',
    num: 704,
    title: 'Binary Search',
    difficulty: 'Basic',
    acceptance: '58.4%',
    companies: ['Google', 'Apple', 'Adobe'],
    tags: ['Binary Search', 'Arrays'],
    description:
      'Given an array of integers `nums` which is sorted in ascending order, and an integer `target`, write a function to search `target` in `nums`. If `target` exists, then return its index. Otherwise, return `-1`.\n\nYou must write an algorithm with `O(log n)` runtime complexity.',
    constraints: [
      '1 <= nums.length <= 10^4',
      '-10^4 < nums[i], target < 10^4',
      'All the integers in nums are unique.',
      'nums is sorted in ascending order.',
    ],
    hints: [
      'Keep left and right pointers at 0 and nums.length - 1.',
      'Check mid = left + Math.floor((right - left) / 2) and halve the search space each step.',
    ],
    solutionOverview:
      'Classic two-pointer binary search on a sorted array. Compare `nums[mid]` with `target` and discard the half that cannot contain the answer. Time: O(log n), Space: O(1).',
    examples: [
      {
        input: 'nums = [-1, 0, 3, 5, 9, 12], target = 9',
        output: '4',
        explanation: '9 exists in nums and its index is 4.',
      },
      {
        input: 'nums = [-1, 0, 3, 5, 9, 12], target = 2',
        output: '-1',
        explanation: '2 does not exist in nums so return -1.',
      },
    ],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function search(nums, target) {
  // Write your code here
  
}`,
      python: `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        # Write your code here
        pass`,
      cpp: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        // Write your code here
        
    }
};`,
      java: `class Solution {
    public int search(int[] nums, int target) {
        // Write your code here
        return -1;
    }
}`,
    },
    testCases: [
      { id: 1, inputDisplay: 'nums = [-1, 0, 3, 5, 9, 12], target = 9', expectedDisplay: '4', args: [[-1, 0, 3, 5, 9, 12], 9], expected: 4, isHidden: false },
      { id: 2, inputDisplay: 'nums = [-1, 0, 3, 5, 9, 12], target = 2', expectedDisplay: '-1', args: [[-1, 0, 3, 5, 9, 12], 2], expected: -1, isHidden: false },
      { id: 3, inputDisplay: 'nums = [5], target = 5', expectedDisplay: '0', args: [[5], 5], expected: 0, isHidden: true },
      { id: 4, inputDisplay: 'nums = [1, 3, 5, 7, 9], target = 1', expectedDisplay: '0', args: [[1, 3, 5, 7, 9], 1], expected: 0, isHidden: true },
    ],
    jsEntry: 'search',
    buildPythonHarness: (userCode, cases) =>
      wrapPythonCases(userCode, cases, 'sol.search(list(c["args"][0]), c["args"][1])'),
    buildCppHarness: (userCode, cases) =>
      wrapCppMain(
        userCode,
        cases
          .map(
            (c) => `{
        vector<int> nums = {${c.args[0].join(', ')}};
        int res = sol.search(nums, ${c.args[1]});
        bool ok = (res == ${c.expected});
        cout << "\\n__PT_RES__:${c.id}:" << (ok ? 1 : 0) << ":" << res << endl;
    }`
          )
          .join('\n    ')
      ),
    buildJavaHarness: (userCode, cases) =>
      wrapJavaMain(
        userCode,
        cases
          .map(
            (c) => `try {
            int res = sol.search(new int[]{${c.args[0].join(', ')}}, ${c.args[1]});
            boolean ok = (res == ${c.expected});
            System.out.println("\\n__PT_RES__:${c.id}:" + (ok ? 1 : 0) + ":" + res);
        } catch (Exception e) {
            System.out.println("\\n__PT_RES__:${c.id}:0:RuntimeException: " + e.getMessage());
        }`
          )
          .join('\n        ')
      ),
  },
];
