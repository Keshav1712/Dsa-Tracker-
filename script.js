// ===== Configuration / data =====
//
// Edit the block below to add questions. Format (one per line):
//   # Topic > Section
//   leetcode|704|Binary Search|E|
//   geeksforgeeks||Array Search|E|https://www.geeksforgeeks.org/...
// Fields: platform | question number (optional) | title | E/M/H | URL (optional for LeetCode numbers)
// You may also use the short LeetCode form: 704|Binary Search|E
// Difficulty is E (Easy), M (Medium), or H (Hard).
// Duplicate question ids/URLs are ignored; removed ids are skipped.
const TOPIC_ORDER = [
  "Array", "Two Pointers", "Sliding Window", "Prefix / Suffix", "Binary Search",
  "Strings", "Hashing", "Sorting", "Recursion",
  "Linked List", "Stack & Queue", "Trees & BST", "Heaps", "Graphs (basics)", "Hashmap Classics",
  "Dynamic Programming", "Backtracking", "Greedy", "Graphs (advanced)", "Trie & Bits",
  "Math & Geometry", "Programming Basics", "Bonus & Misc"
];

const STARTER_QUESTIONS = `
# Array > General
geeksforgeeks||Array Search|E|https://www.geeksforgeeks.org/problems/search-an-element-in-an-array-1587115621/1
geeksforgeeks||Check Equal Arrays|E|https://www.geeksforgeeks.org/problems/check-if-two-arrays-are-equal-or-not3847/1
geeksforgeeks||Missing element of AP|M|https://www.geeksforgeeks.org/problems/missing-element-of-ap2228/1
geeksforgeeks||Rotate Array by One|E|https://www.geeksforgeeks.org/problems/cyclically-rotate-an-array-by-one2614/1
geeksforgeeks||Min and Max in Array|E|https://www.geeksforgeeks.org/problems/find-minimum-and-maximum-element-in-an-array4428/1
geeksforgeeks||Binary Array Sorting|M|https://www.geeksforgeeks.org/problems/binary-array-sorting-1587115620/1
geeksforgeeks||Move all negative elements to end|E|https://www.geeksforgeeks.org/problems/move-all-negative-elements-to-end1813/1
geeksforgeeks||Missing number|E|https://www.geeksforgeeks.org/problems/missing-number4257/1
geeksforgeeks||Find the fine|E|https://www.geeksforgeeks.org/problems/find-the-fine4353/1
geeksforgeeks||Greater on right side|E|https://www.geeksforgeeks.org/problems/greater-on-right-side4305/1
geeksforgeeks||Remove Duplicates Sorted Array|E|https://www.geeksforgeeks.org/problems/remove-duplicate-elements-from-sorted-array/1
geeksforgeeks||Indexes of Subarray Sum|M|https://www.geeksforgeeks.org/problems/subarray-with-given-sum-1587115621/1
geeksforgeeks||Sort 0s, 1s and 2s|M|https://www.geeksforgeeks.org/problems/sort-an-array-of-0s-1s-and-2s4231/1
geeksforgeeks||Equilibrium Point|E|https://www.geeksforgeeks.org/problems/equilibrium-point-1587115620/1
geeksforgeeks||Peak element|M|https://www.geeksforgeeks.org/problems/peak-element/1
geeksforgeeks||Find Transition Point|E|https://www.geeksforgeeks.org/problems/find-transition-point-1587115620/1
geeksforgeeks||Alternate Positive Negative|E|https://www.geeksforgeeks.org/problems/array-of-alternate-ve-and-ve-nos1401/1
geeksforgeeks||Union of 2 Sorted Arrays|M|https://www.geeksforgeeks.org/problems/union-of-two-sorted-arrays-1587115621/1
geeksforgeeks||Three way partitioning|E|https://www.geeksforgeeks.org/problems/three-way-partitioning/1
geeksforgeeks||Frogs and Jumps|E|https://www.geeksforgeeks.org/problems/frogs-and-jumps--170647/1
geeksforgeeks||Min Subsets with Consecutive Numbers|E|https://www.geeksforgeeks.org/problems/min-subsets-with-consecutive-numbers0601/1
geeksforgeeks||Missing And Repeating|E|https://www.geeksforgeeks.org/problems/find-missing-and-repeating2512/1
geeksforgeeks||Rearrange Array Alternately|M|https://www.geeksforgeeks.org/problems/-rearrange-array-alternately-1587115620/1
geeksforgeeks||Pythagorean Triplet|M|https://www.geeksforgeeks.org/problems/pythagorean-triplet3018/1
geeksforgeeks||Rearrange an array with O(1) extra space|M|https://www.geeksforgeeks.org/problems/rearrange-an-array-with-o1-extra-space3142/1
geeksforgeeks||Triplets with Smaller Sum|M|https://www.geeksforgeeks.org/problems/count-triplets-with-sum-smaller-than-x5549/1
geeksforgeeks||Boolean Matrix|M|https://www.geeksforgeeks.org/problems/boolean-matrix-problem-1587115620/1
geeksforgeeks||Row with max 1s|M|https://www.geeksforgeeks.org/problems/row-with-max-1s0023/1
geeksforgeeks||Container With Most Water|M|https://www.geeksforgeeks.org/problems/container-with-most-water0535/1
geeksforgeeks||Maximum Triplet product|M|https://www.geeksforgeeks.org/problems/maximum-triplet-product--170647/1
geeksforgeeks||Coins of Geekland|M|https://www.geeksforgeeks.org/problems/coins-of-geekland--141631/1
leetcode|31|Next Permutation|M|https://leetcode.com/problems/next-permutation
leetcode|204|Count Primes|M|https://leetcode.com/problems/count-primes
leetcode|2079|Watering Plants|M|https://leetcode.com/problems/watering-plants
leetcode|1630|Arithmetic Subarrays|M|https://leetcode.com/problems/arithmetic-subarrays
geeksforgeeks||Majority Element|E|https://www.geeksforgeeks.org/majority-element/
geeksforgeeks||Max Circular Subarray Sum|H|https://www.geeksforgeeks.org/problems/max-circular-subarray-sum-1587115620/1
geeksforgeeks||Subarrays Product Less than K|M|https://www.geeksforgeeks.org/problems/count-the-subarrays-having-product-less-than-k1708/1
geeksforgeeks||Maximum subset XOR|H|https://www.geeksforgeeks.org/problems/maximum-subset-xor/1
geeksforgeeks||Next Smallest Palindrome|H|https://www.geeksforgeeks.org/problems/next-smallest-palindrome4740/1
geeksforgeeks||Count the number of subarrays|H|https://www.geeksforgeeks.org/problems/count-the-number-of-subarrays/1
geeksforgeeks||Largest rectangle of 1s with swapping of columns allowed|H|https://www.geeksforgeeks.org/problems/find-the-largest-rectangle-of-1s-with-swapping-of-columns-allowed0243/1
interviewbit||N/3 Repeat Number|M|https://www.interviewbit.com/problems/n3-repeat-number
geeksforgeeks||Write A Program To Reverse An Array Or String|E|https://www.geeksforgeeks.org/write-a-program-to-reverse-an-array-or-string/
geeksforgeeks||Chocolate Distribution Problem|E|https://www.geeksforgeeks.org/chocolate-distribution-problem/
interviewbit||Repeat and Missing Number Array|M|https://www.interviewbit.com/problems/repeat-and-missing-number-array
geeksforgeeks||?ref=lbp|E|https://www.geeksforgeeks.org/given-a-sorted-and-rotated-array-find-if-there-is-a-pair-with-a-given-sum/?ref=lbp
geeksforgeeks||Given A Sorted And Rotated Array Find If There Is A Pair With A Given Sum|E|https://www.geeksforgeeks.org/given-a-sorted-and-rotated-array-find-if-there-is-a-pair-with-a-given-sum/
geeksforgeeks||Merging Intervals|E|https://www.geeksforgeeks.org/merging-intervals/
geeksforgeeks||Find Minimum Number Of Merge Operations To Make An Array Palindrome|E|https://www.geeksforgeeks.org/find-minimum-number-of-merge-operations-to-make-an-array-palindrome/
geeksforgeeks||Given An Array Of Numbers Arrange The Numbers To Form The Biggest Number|E|https://www.geeksforgeeks.org/given-an-array-of-numbers-arrange-the-numbers-to-form-the-biggest-number/
geeksforgeeks||Space Optimization Using Bit Manipulations|E|https://www.geeksforgeeks.org/space-optimization-using-bit-manipulations/
geeksforgeeks||Longest Subarray Sum Divisible K|E|https://www.geeksforgeeks.org/longest-subarray-sum-divisible-k/
geeksforgeeks||Print All Possible Combinations Of R Elements In A Given Array Of Size N|E|https://www.geeksforgeeks.org/print-all-possible-combinations-of-r-elements-in-a-given-array-of-size-n/
geeksforgeeks||Mos Algorithm Query Square Root Decomposition Set 1 Introduction|E|https://www.geeksforgeeks.org/mos-algorithm-query-square-root-decomposition-set-1-introduction/
geeksforgeeks||Zigzag Or Diagonal Traversal Of Matrix|E|https://www.geeksforgeeks.org/zigzag-or-diagonal-traversal-of-matrix/
geeksforgeeks||Find Number Of Islands|E|https://www.geeksforgeeks.org/find-number-of-islands/
geeksforgeeks||Given Matrix O X Replace O X Surrounded X|E|https://www.geeksforgeeks.org/given-matrix-o-x-replace-o-x-surrounded-x/
geeksforgeeks||Find Common Element Rows Row Wise Sorted Matrix|E|https://www.geeksforgeeks.org/find-common-element-rows-row-wise-sorted-matrix/
geeksforgeeks||Create A Matrix With Alternating Rectangles Of 0 And X|E|https://www.geeksforgeeks.org/create-a-matrix-with-alternating-rectangles-of-0-and-x/
geeksforgeeks||Maximum Size Rectangle Binary Sub Matrix 1s|E|https://www.geeksforgeeks.org/maximum-size-rectangle-binary-sub-matrix-1s/
# Array > Lec 1 : Easy
tuf||Largest Element in an Array|E|https://takeuforward.org/plus/dsa/problems/largest-element
tuf||Second Largest Element in an Array without sorting|E|https://takeuforward.org/plus/dsa/problems/second-largest-element
leetcode|1752|Check if Array Is Sorted and Rotated|E|https://leetcode.com/problems/check-if-array-is-sorted-and-rotated
leetcode|26|Remove Duplicates from Sorted Array|E|https://leetcode.com/problems/remove-duplicates-from-sorted-array
leetcode|189|Rotate Array|M|https://leetcode.com/problems/rotate-array
leetcode|283|Move Zeroes|E|https://leetcode.com/problems/move-zeroes
tuf||Linear Search|E|https://takeuforward.org/plus/dsa/problems/linear-search
tuf||Find the Union|M|https://takeuforward.org/plus/dsa/problems/union-of-two-sorted-arrays
leetcode|485|Max Consecutive Ones|E|https://leetcode.com/problems/max-consecutive-ones
tuf||Longest subarray with given sum K(positives)|M|https://takeuforward.org/plus/dsa/problems/longest-subarray-with-sum-k
# Array > Lec 2 : Medium
leetcode|75|Sort Colors|M|https://leetcode.com/problems/sort-colors
leetcode|169|Majority Element|E|https://leetcode.com/problems/majority-element
tuf||Print subarray with maximum subarray sum (extended version of above problem)|M|https://takeuforward.org/plus/dsa/problems/kadane's-algorithm
leetcode|2149|Rearrange Array Elements by Sign|M|https://leetcode.com/problems/rearrange-array-elements-by-sign
tuf||Leaders in an Array problem|E|https://takeuforward.org/plus/dsa/problems/leaders-in-an-array
leetcode|560|Subarray Sum Equals K|M|https://leetcode.com/problems/subarray-sum-equals-k
# Array > Lec 3 : Hard
leetcode|229|Majority Element II|M|https://leetcode.com/problems/majority-element-ii
leetcode|18|4Sum|M|https://leetcode.com/problems/4sum
tuf||Largest Subarray with 0 Sum|M|https://takeuforward.org/plus/dsa/problems/largest-subarray-with-sum-0
interviewbit||Count number of subarrays with given xor K|M|https://www.interviewbit.com/problems/subarray-with-given-xor
leetcode|88|Merge Sorted Array|E|https://leetcode.com/problems/merge-sorted-array
tuf||Find the repeating and missing number|E|https://takeuforward.org/plus/dsa/problems/find-the-repeating-and-missing-number
tuf||Count Inversions|M|https://takeuforward.org/plus/dsa/problems/count-inversions
leetcode|493|Reverse Pairs|H|https://leetcode.com/problems/reverse-pairs
# Two Pointers > General
leetcode|125|Valid Palindrome|E|https://leetcode.com/problems/valid-palindrome
leetcode|167|Two Sum II - Input Array Is Sorted|M|https://leetcode.com/problems/two-sum-ii-input-array-is-sorted
leetcode|11|Container With Most Water|M|https://leetcode.com/problems/container-with-most-water
leetcode|42|Trapping Rain Water|H|https://leetcode.com/problems/trapping-rain-water
leetcode|15|3Sum|M|https://leetcode.com/problems/3sum
# Two Pointers > Lec 1 : Medium Problems
leetcode|1004|Max Consecutive Ones III|M|https://leetcode.com/problems/max-consecutive-ones-iii
tuf||Fruit Into Baskets|M|https://takeuforward.org/plus/dsa/problems/fruit-into-baskets
leetcode|930|Binary Subarrays With Sum|M|https://leetcode.com/problems/binary-subarrays-with-sum
leetcode|1248|Count Number of Nice Subarrays|M|https://leetcode.com/problems/count-number-of-nice-subarrays
leetcode|1358|Number of Substrings Containing All Three Characters|M|https://leetcode.com/problems/number-of-substrings-containing-all-three-characters
leetcode|1423|Maximum Points You Can Obtain from Cards|M|https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards
# Two Pointers > Lec 2 : Hard Problems
leetcode|340|Longest Substring with At Most K Distinct Characters|M|https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters
leetcode|727|Minimum Window Subsequence|H|https://leetcode.com/problems/minimum-window-subsequence
# Sliding Window > General
leetcode|121|Best Time to Buy and Sell Stock|E|https://leetcode.com/problems/best-time-to-buy-and-sell-stock
leetcode|3|Longest Substring Without Repeating Characters|M|https://leetcode.com/problems/longest-substring-without-repeating-characters
leetcode|424|Longest Repeating Character Replacement|M|https://leetcode.com/problems/longest-repeating-character-replacement
leetcode|567|Permutation in String|M|https://leetcode.com/problems/permutation-in-string
leetcode|76|Minimum Window Substring|H|https://leetcode.com/problems/minimum-window-substring
leetcode|239|Sliding Window Maximum|H|https://leetcode.com/problems/sliding-window-maximum
# Binary Search > General
leetcode|704|Binary Search|E|https://leetcode.com/problems/binary-search
leetcode|74|Search a 2D Matrix|M|https://leetcode.com/problems/search-a-2d-matrix
leetcode|875|Koko Eating Bananas|M|https://leetcode.com/problems/koko-eating-bananas
leetcode|33|Search in Rotated Sorted Array|M|https://leetcode.com/problems/search-in-rotated-sorted-array
leetcode|981|Time Based Key-Value Store|M|https://leetcode.com/problems/time-based-key-value-store
leetcode|153|Find Minimum in Rotated Sorted Array|M|https://leetcode.com/problems/find-minimum-in-rotated-sorted-array
leetcode|4|Median of Two Sorted Arrays|H|https://leetcode.com/problems/median-of-two-sorted-arrays
# Binary Search > Lec 1 : BS on 1D Arrays
tuf||Implement Lower Bound|E|https://takeuforward.org/plus/dsa/problems/lower-bound-
tuf||Implement Upper Bound|E|https://takeuforward.org/plus/dsa/problems/upper-bound
leetcode|35|Search Insert Position|E|https://leetcode.com/problems/search-insert-position
tuf||Floor/Ceil in Sorted Array|M|https://takeuforward.org/plus/dsa/problems/floor-and-ceil-in-sorted-array
leetcode|34|Find First and Last Position of Element in Sorted Array|M|https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array
tuf||Count occurrences of a number in a sorted array with duplicates|E|https://takeuforward.org/plus/dsa/problems/count-occurrences-in-a-sorted-array
leetcode|81|Search in Rotated Sorted Array II|M|https://leetcode.com/problems/search-in-rotated-sorted-array-ii
tuf||Find out how many times has an array been rotated|E|https://takeuforward.org/plus/dsa/problems/find-out-how-many-times-the-array-is-rotated
leetcode|540|Single Element in a Sorted Array|M|https://leetcode.com/problems/single-element-in-a-sorted-array
leetcode|162|Find Peak Element|M|https://leetcode.com/problems/find-peak-element
# Binary Search > Lec 2 : BS on Answers
tuf||Find square root of a number in log n|E|https://takeuforward.org/plus/dsa/problems/find-square-root-of-a-number
tuf||Find the Nth root of a number using binary search|M|https://takeuforward.org/plus/dsa/problems/find-nth-root-of-a-number
leetcode|1482|Minimum Number of Days to Make m Bouquets|M|https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets
leetcode|1283|Find the Smallest Divisor Given a Threshold|M|https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold
leetcode|1011|Capacity To Ship Packages Within D Days|M|https://leetcode.com/problems/capacity-to-ship-packages-within-d-days
leetcode|1539|Kth Missing Positive Number|E|https://leetcode.com/problems/kth-missing-positive-number
tuf||Book Allocation Problem|M|https://takeuforward.org/plus/dsa/problems/book-allocation-problem
leetcode|410|Split Array Largest Sum|H|https://leetcode.com/problems/split-array-largest-sum
tuf||Painter's partition|M|https://takeuforward.org/plus/dsa/problems/painters-partition
leetcode|774|Minimize Max Distance to Gas Station|H|https://leetcode.com/problems/minimize-max-distance-to-gas-station
tuf||Kth element of 2 sorted arrays|M|https://takeuforward.org/plus/dsa/problems/kth-element-of-2-sorted-arrays
# Binary Search > Lec 3 : BS on 2D Arrays
tuf||Find the row with maximum number of 1's|M|https://takeuforward.org/plus/dsa/problems/find-row-with-maximum-1's
leetcode|240|Search a 2D Matrix II|M|https://leetcode.com/problems/search-a-2d-matrix-ii
leetcode|1901|Find a Peak Element II|M|https://leetcode.com/problems/find-a-peak-element-ii
tuf||Matrix Median|H|https://takeuforward.org/plus/dsa/problems/matrix-median
# Strings > General
geeksforgeeks||Reverse a String|E|https://www.geeksforgeeks.org/problems/reverse-a-string/1
geeksforgeeks||Strings Rotations of Each Other|M|https://www.geeksforgeeks.org/problems/check-if-strings-are-rotations-of-each-other-or-not-1587115620/1
geeksforgeeks||Most Frequent Character|E|https://www.geeksforgeeks.org/problems/maximum-occuring-character-1587115620/1
geeksforgeeks||Binary String|E|https://www.geeksforgeeks.org/problems/binary-string-1587115620/1
geeksforgeeks||Anagram of String|E|https://www.geeksforgeeks.org/problems/anagram-of-string/1
geeksforgeeks||Merge two strings|E|https://www.geeksforgeeks.org/problems/merge-two-strings2736/1
geeksforgeeks||Reverse Words|E|https://www.geeksforgeeks.org/problems/reverse-words-in-a-given-string5459/1
geeksforgeeks||Palindrome String|E|https://www.geeksforgeeks.org/problems/palindrome-string0817/1
geeksforgeeks||Longest Common Prefix of Strings|E|https://www.geeksforgeeks.org/problems/longest-common-prefix-in-an-array5129/1
geeksforgeeks||Roman Number to Integer|E|https://www.geeksforgeeks.org/problems/roman-number-to-integer3201/1
leetcode|58|Length of Last Word|E|https://leetcode.com/problems/length-of-last-word
geeksforgeeks||Longest substring with distinct characters|M|https://www.geeksforgeeks.org/problems/longest-distinct-characters-in-string5848/1
geeksforgeeks||String Duplicates Removal|E|https://www.geeksforgeeks.org/problems/remove-all-duplicates-from-a-given-string4321/1
geeksforgeeks||Min Number of Flips|E|https://www.geeksforgeeks.org/problems/min-number-of-flips3210/1
geeksforgeeks||Meta Strings|E|https://www.geeksforgeeks.org/problems/meta-strings5713/1
geeksforgeeks||Smallest window containing 0, 1 and 2|E|https://www.geeksforgeeks.org/problems/smallest-window-containing-0-1-and-2--170637/1
geeksforgeeks||Generate Grey Code Sequences|E|https://www.geeksforgeeks.org/problems/generate-grey-code-sequences/1
geeksforgeeks||Sum of two large numbers|M|https://www.geeksforgeeks.org/problems/sum-of-numbers-or-number1219/1
geeksforgeeks||Length of the longest substring|M|https://www.geeksforgeeks.org/problems/length-of-the-longest-substring3036/1
geeksforgeeks||Longest Prefix Suffix|H|https://www.geeksforgeeks.org/problems/longest-prefix-suffix2527/1
geeksforgeeks||Smallest distinct window|M|https://www.geeksforgeeks.org/problems/smallest-distant-window3132/1
geeksforgeeks||Case-specific Sorting of Strings|M|https://www.geeksforgeeks.org/problems/case-specific-sorting-of-strings4845/1
geeksforgeeks||Excel Sheet Part - 1|M|https://www.geeksforgeeks.org/problems/excel-sheet5448/1
geeksforgeeks||Transform String|M|https://www.geeksforgeeks.org/problems/transform-string5648/1
geeksforgeeks||Remove and Reverse|M|https://www.geeksforgeeks.org/problems/remove-and-reverse--170634/1
geeksforgeeks||String formation from substring|M|https://www.geeksforgeeks.org/problems/string-formation-from-substring2734/1
geeksforgeeks||Minimum Days|M|https://www.geeksforgeeks.org/problems/minimum-days--170646/1
interviewbit||Remove Consecutive Characters|E|https://www.interviewbit.com/problems/remove-consecutive-characters
interviewbit||Bulls and Cows|M|https://www.interviewbit.com/problems/bulls-and-cows
interviewbit||Atoi|M|https://www.interviewbit.com/problems/atoi
interviewbit||Valid Ip Addresses|M|https://www.interviewbit.com/problems/valid-ip-addresses
interviewbit||Integer To Roman|M|https://www.interviewbit.com/problems/integer-to-roman
geeksforgeeks||Min Chars to Add for Palindrome|H|https://www.geeksforgeeks.org/problems/minimum-characters-to-be-added-at-front-to-make-string-palindrome/1
geeksforgeeks||Wildcard string matching|H|https://www.geeksforgeeks.org/problems/wildcard-string-matching1126/1
geeksforgeeks||Longest Palindromic Substring in Linear Time|H|https://www.geeksforgeeks.org/problems/longest-palindromic-substring-in-linear-time/1
geeksforgeeks||Numbers with one absolute difference|M|https://www.geeksforgeeks.org/problems/numbers-with-one-absolute-difference2416/1
interviewbit||Stringoholics|H|https://www.interviewbit.com/problems/stringoholics
interviewbit||Power of 2|M|https://www.interviewbit.com/problems/power-of-2
interviewbit||Justified Text|H|https://www.interviewbit.com/problems/justified-text
geeksforgeeks||Remove Consecutive Characters|E|https://www.geeksforgeeks.org/problems/consecutive-elements2306/1
leetcode|14|Longest Common Prefix|E|https://leetcode.com/problems/longest-common-prefix
geeksforgeeks||Convert Sentence Equivalent Mobile Numeric Keypad Sequence|E|https://www.geeksforgeeks.org/convert-sentence-equivalent-mobile-numeric-keypad-sequence/
geeksforgeeks||Print All The Duplicates In The Input String|E|https://www.geeksforgeeks.org/print-all-the-duplicates-in-the-input-string/
geeksforgeeks||Next Permutation|M|https://www.geeksforgeeks.org/problems/next-permutation5226/1
geeksforgeeks||Rabin Karp Algorithm For Pattern Searching|E|https://www.geeksforgeeks.org/rabin-karp-algorithm-for-pattern-searching/
geeksforgeeks||Transform One String To Another Using Minimum Number Of Given Operation|E|https://www.geeksforgeeks.org/transform-one-string-to-another-using-minimum-number-of-given-operation/
geeksforgeeks||Boyer Moore Algorithm For Pattern Searching|E|https://www.geeksforgeeks.org/boyer-moore-algorithm-for-pattern-searching/
# Strings > Lec 1 : Basic and Easy String Problems
leetcode|1021|Remove Outermost Parentheses|E|https://leetcode.com/problems/remove-outermost-parentheses
leetcode|151|Reverse Words in a String|M|https://leetcode.com/problems/reverse-words-in-a-string
leetcode|1903|Largest Odd Number in String|E|https://leetcode.com/problems/largest-odd-number-in-string
leetcode|205|Isomorphic Strings|E|https://leetcode.com/problems/isomorphic-strings
leetcode|796|Rotate String|E|https://leetcode.com/problems/rotate-string
# Strings > Lec 2 : Medium String Problems
leetcode|451|Sort Characters By Frequency|M|https://leetcode.com/problems/sort-characters-by-frequency
leetcode|1614|Maximum Nesting Depth of the Parentheses|E|https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses
leetcode|13|Roman to Integer|E|https://leetcode.com/problems/roman-to-integer
leetcode|8|String to Integer (atoi)|M|https://leetcode.com/problems/string-to-integer-atoi
leetcode|992|Subarrays with K Different Integers|H|https://leetcode.com/problems/subarrays-with-k-different-integers
leetcode|1781|Sum of Beauty of All Substrings|M|https://leetcode.com/problems/sum-of-beauty-of-all-substrings
# Strings > Lec 1 : Hard Problems
leetcode|921|Minimum Add to Make Parentheses Valid|M|https://leetcode.com/problems/minimum-add-to-make-parentheses-valid
leetcode|38|Count and Say|M|https://leetcode.com/problems/count-and-say
leetcode|28|Find the Index of the First Occurrence in a String|E|https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string
leetcode|686|Repeated String Match|M|https://leetcode.com/problems/repeated-string-match
leetcode|214|Shortest Palindrome|H|https://leetcode.com/problems/shortest-palindrome
leetcode|1392|Longest Happy Prefix|H|https://leetcode.com/problems/longest-happy-prefix
tuf||Count palindromic subsequence in given string|M|https://takeuforward.org/plus/dsa/problems/count-palindromic-subsequences
# Hashing > General
leetcode|217|Contains Duplicate|E|https://leetcode.com/problems/contains-duplicate
leetcode|242|Valid Anagram|E|https://leetcode.com/problems/valid-anagram
leetcode|1|Two Sum|E|https://leetcode.com/problems/two-sum
leetcode|49|Group Anagrams|M|https://leetcode.com/problems/group-anagrams
leetcode|347|Top K Frequent Elements|M|https://leetcode.com/problems/top-k-frequent-elements
leetcode|271|Encode and Decode Strings|M|https://leetcode.com/problems/encode-and-decode-strings
leetcode|238|Product of Array Except Self|M|https://leetcode.com/problems/product-of-array-except-self
leetcode|36|Valid Sudoku|M|https://leetcode.com/problems/valid-sudoku
leetcode|128|Longest Consecutive Sequence|M|https://leetcode.com/problems/longest-consecutive-sequence
interviewbit||First Repeating element|E|https://www.interviewbit.com/problems/first-repeating-element
interviewbit||2 Sum|E|https://www.interviewbit.com/problems/2-sum
geeksforgeeks||Union of Arrays with Duplicates|E|https://www.geeksforgeeks.org/problems/union-of-two-arrays3538/1
geeksforgeeks||At Least K Occurrences|E|https://www.geeksforgeeks.org/problems/first-element-to-occur-k-times5150/1
interviewbit||Diffk II|M|https://www.interviewbit.com/problems/diffk-ii
interviewbit||Longest Substring Without Repeat|E|https://www.interviewbit.com/problems/longest-substring-without-repeat
interviewbit||Pairs With Given Xor|M|https://www.interviewbit.com/problems/pairs-with-given-xor
geeksforgeeks||Sum of f(a[i], a[j]) over all pairs in an array of n integers|E|https://www.geeksforgeeks.org/problems/sum-of-fai-aj-over-all-pairs-in-an-array-of-n-integers4057/1
geeksforgeeks||Substrings with same first and last characters|E|https://www.geeksforgeeks.org/problems/substrings-with-similar-first-and-last-characters3644/1
geeksforgeeks||Largest subarray with 0 sum|M|https://www.geeksforgeeks.org/problems/largest-subarray-with-0-sum/1
geeksforgeeks||Count distinct elements in every window|M|https://www.geeksforgeeks.org/problems/count-distinct-elements-in-every-window/1
geeksforgeeks||Largest subarray of 0's and 1's|E|https://www.geeksforgeeks.org/problems/largest-subarray-of-0s-and-1s/1
geeksforgeeks||Longest Consecutive Subsequence|M|https://www.geeksforgeeks.org/problems/longest-consecutive-subsequence2449/1
interviewbit||Colorful Number|E|https://www.interviewbit.com/problems/colorful-number
interviewbit||Subarray with B odd numbers|M|https://www.interviewbit.com/problems/subarray-with-b-odd-numbers
interviewbit||An Increment Problem|M|https://www.interviewbit.com/problems/an-increment-problem
interviewbit||Substring Concatenation|H|https://www.interviewbit.com/problems/substring-concatenation
interviewbit||Copy List|M|https://www.interviewbit.com/problems/copy-list
geeksforgeeks||Triplet Sum in Array|M|https://www.geeksforgeeks.org/problems/triplet-sum-in-array-1587115621/1
geeksforgeeks||Nuts and Bolts Problem|M|https://www.geeksforgeeks.org/problems/nuts-and-bolts-problem0431/1
geeksforgeeks||Subarrays with equal 1s and 0s|M|https://www.geeksforgeeks.org/problems/count-subarrays-with-equal-number-of-1s-and-0s-1587115620/1
geeksforgeeks||Longest subarray with sum divisible by K|M|https://www.geeksforgeeks.org/problems/longest-subarray-with-sum-divisible-by-k1259/1
geeksforgeeks||Equal 0, 1 and 2|M|https://www.geeksforgeeks.org/problems/equal-0-1-and-23208/1
interviewbit||Points on the Straight Line|M|https://www.interviewbit.com/problems/points-on-the-straight-line
interviewbit||Fraction|M|https://www.interviewbit.com/problems/fraction
interviewbit||Window String|M|https://www.interviewbit.com/problems/window-string
interviewbit||4 Sum|M|https://www.interviewbit.com/problems/4-sum
interviewbit||Two out of Three|M|https://www.interviewbit.com/problems/two-out-of-three
geeksforgeeks||Joey doesn't share food|H|https://www.geeksforgeeks.org/problems/joey-doesnt-share-food5712/1
# Sorting > General
leetcode|253|Meeting Rooms II|M|https://leetcode.com/problems/meeting-rooms-ii
leetcode|57|Insert Interval|M|https://leetcode.com/problems/insert-interval
leetcode|56|Merge Intervals|M|https://leetcode.com/problems/merge-intervals
leetcode|435|Non-overlapping Intervals|M|https://leetcode.com/problems/non-overlapping-intervals
leetcode|252|Meeting Rooms|E|https://leetcode.com/problems/meeting-rooms
leetcode|1851|Minimum Interval to Include Each Query|H|https://leetcode.com/problems/minimum-interval-to-include-each-query
geeksforgeeks||Sorted Array Search|E|https://www.geeksforgeeks.org/problems/who-will-win-1587115621/1
geeksforgeeks||Last index of One|E|https://www.geeksforgeeks.org/problems/last-index-of-15847/1
geeksforgeeks||Count the Zeros|E|https://www.geeksforgeeks.org/problems/count-the-zeros2550/1
geeksforgeeks||Elements in the Range|E|https://www.geeksforgeeks.org/problems/elements-in-the-range2834/1
geeksforgeeks||Bubble Sort|E|https://www.geeksforgeeks.org/problems/bubble-sort/1
geeksforgeeks||Insertion Sort|E|https://www.geeksforgeeks.org/problems/insertion-sort/1
geeksforgeeks||First and last occurrences of x|E|https://www.geeksforgeeks.org/problems/first-and-last-occurrences-of-x2041/1
geeksforgeeks||Count zeros in a sorted matrix|E|https://www.geeksforgeeks.org/problems/count-zeros-in-a-sorted-matrix/1
geeksforgeeks||Array Subset|E|https://www.geeksforgeeks.org/problems/array-subset-of-another-array2317/1
geeksforgeeks||Selection Sort|E|https://www.geeksforgeeks.org/problems/selection-sort/1
geeksforgeeks||Floor in a Sorted Array|E|https://www.geeksforgeeks.org/problems/floor-in-a-sorted-array-1587115620/1
geeksforgeeks||Radix Sort|M|https://www.geeksforgeeks.org/problems/radix-sort/1
geeksforgeeks||Search in a Row-Column sorted matrix|E|https://www.geeksforgeeks.org/problems/search-in-a-matrix17201720/1
geeksforgeeks||Bitonic Point|E|https://www.geeksforgeeks.org/problems/maximum-value-in-a-bitonic-array3001/1
geeksforgeeks||Two Repeated Elements|M|https://www.geeksforgeeks.org/problems/two-repeated-elements-1587115621/1
geeksforgeeks||More than n/k Occurrences|E|https://www.geeksforgeeks.org/problems/count-element-occurences/1
geeksforgeeks||Number and the Digit Sum|E|https://www.geeksforgeeks.org/problems/number-and-the-digit-sum4021/1
geeksforgeeks||Find triplets with zero sum|M|https://www.geeksforgeeks.org/problems/find-triplets-with-zero-sum/1
geeksforgeeks||Sort Array II|E|https://www.geeksforgeeks.org/problems/sort-the-array0055/1
geeksforgeeks||Sort in specific order|M|https://www.geeksforgeeks.org/problems/sort-in-specific-order2422/1
geeksforgeeks||Sort a String|E|https://www.geeksforgeeks.org/problems/sort-a-string2943/1
geeksforgeeks||Triplet Family|E|https://www.geeksforgeeks.org/problems/triplet-family/1
geeksforgeeks||Merge and Sort|E|https://www.geeksforgeeks.org/problems/merge-and-sort5821/1
geeksforgeeks||Merging two unsorted arrays in sorted order|E|https://www.geeksforgeeks.org/problems/merging-two-unsorted-arrays-in-sorted-order1020/1
geeksforgeeks||Rope Cutting|E|https://www.geeksforgeeks.org/problems/rope-cutting3334/1
geeksforgeeks||Make array elements unique|M|https://www.geeksforgeeks.org/problems/make-array-elements-unique--170645/1
geeksforgeeks||Kth Smallest|M|https://www.geeksforgeeks.org/problems/kth-smallest-element5635/1
geeksforgeeks||Smallest Positive Missing|M|https://www.geeksforgeeks.org/problems/smallest-positive-missing-number-1587115621/1
geeksforgeeks||Sort according to an Array|M|https://www.geeksforgeeks.org/problems/relative-sorting4323/1
geeksforgeeks||Square Root|E|https://www.geeksforgeeks.org/problems/square-root/1
geeksforgeeks||Search in a sorted Matrix|M|https://www.geeksforgeeks.org/problems/search-in-a-matrix-1587115621/1
geeksforgeeks||Smallest number with at least n trailing zeroes in factorial|M|https://www.geeksforgeeks.org/problems/smallest-factorial-number5929/1
geeksforgeeks||Merge Sort|M|https://www.geeksforgeeks.org/problems/merge-sort/1
geeksforgeeks||Quick Sort|M|https://www.geeksforgeeks.org/problems/quick-sort/1
geeksforgeeks||Count Inversions|M|https://www.geeksforgeeks.org/problems/inversion-of-array-1587115620/1
geeksforgeeks||4 Sum - All Quadruples|M|https://www.geeksforgeeks.org/problems/find-all-four-sum-numbers1732/1
geeksforgeeks||Minimum Swaps to Sort|M|https://www.geeksforgeeks.org/problems/minimum-swaps/1
geeksforgeeks||Number of pairs|M|https://www.geeksforgeeks.org/problems/number-of-pairs3422/1
leetcode|912|Sort an Array|M|https://leetcode.com/problems/sort-an-array
geeksforgeeks||Sort Elements by Decreasing Frequency|M|https://www.geeksforgeeks.org/problems/sorting-elements-of-an-array-by-frequency-1587115621/1
geeksforgeeks||Overlapping Intervals|M|https://www.geeksforgeeks.org/problems/overlapping-intervals--170633/1
geeksforgeeks||Find minimum number of Laptops required|M|https://www.geeksforgeeks.org/problems/find-minimum-number-of-laptops-required--170645/1
geeksforgeeks||LCP|M|https://www.geeksforgeeks.org/problems/lcp--170637/1
leetcode|754|Reach a Number|M|https://leetcode.com/problems/reach-a-number
leetcode|475|Heaters|M|https://leetcode.com/problems/heaters
leetcode|825|Friends Of Appropriate Ages|M|https://leetcode.com/problems/friends-of-appropriate-ages
leetcode|16|3Sum Closest|M|https://leetcode.com/problems/3sum-closest
leetcode|400|Nth Digit|M|https://leetcode.com/problems/nth-digit
geeksforgeeks||Sort a 2D vector diagonally|M|https://www.geeksforgeeks.org/problems/diagonal-morning-assembly0028/1
geeksforgeeks||Maximum Intersecting Lines|M|https://www.geeksforgeeks.org/problems/maximum-intersecting-lines--170647/1
geeksforgeeks||Merge Without Extra Space|M|https://www.geeksforgeeks.org/problems/merge-two-sorted-arrays-1587115620/1
geeksforgeeks||Median of the Subarrays|H|https://www.geeksforgeeks.org/problems/median-of-the-subarrays--170647/1
interviewbit||Median of Array|M|https://www.interviewbit.com/problems/median-of-array
interviewbit||Implement Power Function|E|https://www.interviewbit.com/problems/implement-power-function
interviewbit||WoodCutting Made Easy!|M|https://www.interviewbit.com/problems/woodcutting-made-easy
interviewbit||Matrix Median|M|https://www.interviewbit.com/problems/matrix-median
interviewbit||Allocate Books|M|https://www.interviewbit.com/problems/allocate-books
interviewbit||Painter's Partition Problem|M|https://www.interviewbit.com/problems/painters-partition-problem
interviewbit||Red Zone|H|https://www.interviewbit.com/problems/red-zone
leetcode|363|Max Sum of Rectangle No Larger Than K|H|https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k
leetcode|483|Smallest Good Base|H|https://leetcode.com/problems/smallest-good-base
leetcode|2560|House Robber IV|M|https://leetcode.com/problems/house-robber-iv
leetcode|164|Maximum Gap|M|https://leetcode.com/problems/maximum-gap
geeksforgeeks||Permute Two Arrays Sum Every Pair Greater Equal K|E|https://www.geeksforgeeks.org/permute-two-arrays-sum-every-pair-greater-equal-k/
geeksforgeeks||Counting Sort|E|https://www.geeksforgeeks.org/problems/counting-sort/1
geeksforgeeks||Find Common Elements Three Sorted Arrays|E|https://www.geeksforgeeks.org/find-common-elements-three-sorted-arrays/
geeksforgeeks||Searching Array Adjacent Differ K|E|https://www.geeksforgeeks.org/searching-array-adjacent-differ-k/
geeksforgeeks||Ceiling In A Sorted Array|E|https://www.geeksforgeeks.org/ceiling-in-a-sorted-array/
geeksforgeeks||Find A Pair With The Given Difference|E|https://www.geeksforgeeks.org/find-a-pair-with-the-given-difference/
geeksforgeeks||Count Triplets With Sum Smaller That A Given Value|E|https://www.geeksforgeeks.org/count-triplets-with-sum-smaller-that-a-given-value/
geeksforgeeks||Maximum Sum Such That No Two Elements Are Adjacent|E|https://www.geeksforgeeks.org/maximum-sum-such-that-no-two-elements-are-adjacent/
geeksforgeeks||Merge Two Sorted Arrays O1 Extra Space|E|https://www.geeksforgeeks.org/merge-two-sorted-arrays-o1-extra-space/
geeksforgeeks||Find Duplicates In On Time And Constant Extra Space|E|https://www.geeksforgeeks.org/find-duplicates-in-on-time-and-constant-extra-space/
geeksforgeeks||A Product Array Puzzle|E|https://www.geeksforgeeks.org/a-product-array-puzzle/
geeksforgeeks||Make Array Elements Equal Minimum Cost|E|https://www.geeksforgeeks.org/make-array-elements-equal-minimum-cost/
geeksforgeeks||Check Reversing Sub Array Make Array Sorted|E|https://www.geeksforgeeks.org/check-reversing-sub-array-make-array-sorted/
geeksforgeeks||Find Four Elements That Sum To A Given Value Set 2|E|https://www.geeksforgeeks.org/find-four-elements-that-sum-to-a-given-value-set-2/
geeksforgeeks||Median Of Two Sorted Arrays Of Different Sizes|E|https://www.geeksforgeeks.org/median-of-two-sorted-arrays-of-different-sizes/
geeksforgeeks||Median Of Stream Of Integers Running Integers|E|https://www.geeksforgeeks.org/median-of-stream-of-integers-running-integers/
geeksforgeeks||Print All Subarrays With 0 Sum|E|https://www.geeksforgeeks.org/print-all-subarrays-with-0-sum/
spoj||AGGRCOW|E|https://www.spoj.com/problems/AGGRCOW/
geeksforgeeks||Allocate Minimum Pages|M|https://www.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0937/1
geeksforgeeks||Minimum Number Swaps Required Sort Array|E|https://www.geeksforgeeks.org/minimum-number-swaps-required-sort-array/
# Sorting > Lec 1 : Sorting-I
tuf||Selection Sort|E|https://takeuforward.org/plus/dsa/problems/selection-sort
tuf||Bubble Sort|E|https://takeuforward.org/plus/dsa/problems/bubble-sort
tuf||Insertion Sort|E|https://takeuforward.org/plus/dsa/problems/recursive-insertion-sort
# Sorting > Lec 2 : Sorting-II
tuf||Merge Sort|M|https://takeuforward.org/plus/dsa/problems/merge-sorting
tuf||Recursive Bubble Sort|E|https://takeuforward.org/plus/dsa/problems/recursive-bubble-sort
tuf||Quick Sort|M|https://takeuforward.org/plus/dsa/problems/quick-sorting
# Recursion > Lec 1 : Get a Strong Hold
leetcode|1922|Count Good Numbers|M|https://leetcode.com/problems/count-good-numbers
tuf||Sort a stack using recursion|M|https://takeuforward.org/plus/dsa/problems/sort-a-stack
tuf||Reverse a stack using recursion|M|https://takeuforward.org/plus/dsa/problems/reverse-a-stack
# Recursion > Lec 2 : Subsequences Pattern
tuf||Generate all binary strings|E|https://takeuforward.org/plus/dsa/problems/generate-binary-strings-without-consecutive-1s
leetcode|940|Distinct Subsequences II|H|https://leetcode.com/problems/distinct-subsequences-ii
tuf||Count all subsequences with sum K|M|https://takeuforward.org/plus/dsa/problems/count-all-subsequences-with-sum-k
tuf||Check if there exists a subsequence with sum K|M|https://takeuforward.org/plus/dsa/problems/check-if-there-exists-a-subsequence-with-sum-k
tuf||Subset Sum-I|M|https://takeuforward.org/plus/dsa/problems/subsets-i
leetcode|216|Combination Sum III|M|https://leetcode.com/problems/combination-sum-iii
# Recursion > Lec 3 : Trying out all Combos / Hard
tuf||Rat in a Maze|M|https://takeuforward.org/plus/dsa/problems/rat-in-a-maze
tuf||M Coloring Problem|M|https://takeuforward.org/plus/dsa/problems/m-coloring-problem
leetcode|37|Sudoku Solver|H|https://leetcode.com/problems/sudoku-solver
leetcode|282|Expression Add Operators|H|https://leetcode.com/problems/expression-add-operators
# Linked List > General
leetcode|206|Reverse Linked List|E|https://leetcode.com/problems/reverse-linked-list
leetcode|143|Reorder List|M|https://leetcode.com/problems/reorder-list
leetcode|21|Merge Two Sorted Lists|E|https://leetcode.com/problems/merge-two-sorted-lists
leetcode|19|Remove Nth Node From End of List|M|https://leetcode.com/problems/remove-nth-node-from-end-of-list
leetcode|138|Copy List with Random Pointer|M|https://leetcode.com/problems/copy-list-with-random-pointer
leetcode|2|Add Two Numbers|M|https://leetcode.com/problems/add-two-numbers
leetcode|141|Linked List Cycle|E|https://leetcode.com/problems/linked-list-cycle
leetcode|146|LRU Cache|M|https://leetcode.com/problems/lru-cache
leetcode|287|Find the Duplicate Number|M|https://leetcode.com/problems/find-the-duplicate-number
leetcode|23|Merge k Sorted Lists|H|https://leetcode.com/problems/merge-k-sorted-lists
leetcode|25|Reverse Nodes in k-Group|H|https://leetcode.com/problems/reverse-nodes-in-k-group
geeksforgeeks||Print Linked List|E|https://www.geeksforgeeks.org/problems/print-linked-list-elements/1
geeksforgeeks||Linked List Insertion At End|E|https://www.geeksforgeeks.org/problems/linked-list-insertion-1587115620/1
geeksforgeeks||Find Length of Linked List|E|https://www.geeksforgeeks.org/problems/count-nodes-of-linked-list/1
geeksforgeeks||Check If Circular Linked List|E|https://www.geeksforgeeks.org/problems/circular-linked-list/1
geeksforgeeks||Identical Linked Lists|E|https://www.geeksforgeeks.org/problems/identical-linked-lists/1
geeksforgeeks||Insert in a Sorted List|E|https://www.geeksforgeeks.org/problems/insert-in-a-sorted-list/1
geeksforgeeks||Insert in Middle of Linked List|E|https://www.geeksforgeeks.org/problems/insert-in-middle-of-linked-list/1
geeksforgeeks||Delete in a Doubly Linked List|E|https://www.geeksforgeeks.org/problems/delete-node-in-doubly-linked-list/1
geeksforgeeks||Reverse a Doubly Linked List|E|https://www.geeksforgeeks.org/problems/reverse-a-doubly-linked-list/1
geeksforgeeks||Delete Alternate Nodes|E|https://www.geeksforgeeks.org/problems/delete-alternate-nodes/1
geeksforgeeks||Find the Sum of Last N nodes of the Linked List|E|https://www.geeksforgeeks.org/problems/find-the-sum-of-last-n-nodes-of-the-linked-list/1
geeksforgeeks||Find n/k th node in Linked list|E|https://www.geeksforgeeks.org/problems/find-nk-th-node-in-linked-list/1
geeksforgeeks||Detect Loop in linked list|M|https://www.geeksforgeeks.org/problems/detect-loop-in-linked-list/1
geeksforgeeks||Move Last Element to Front of a Linked List|E|https://www.geeksforgeeks.org/problems/move-last-element-to-front-of-a-linked-list/1
geeksforgeeks||Kth from End of Linked List|E|https://www.geeksforgeeks.org/problems/nth-node-from-end-of-linked-list/1
geeksforgeeks||Middle of a Linked List|E|https://www.geeksforgeeks.org/problems/finding-middle-element-in-a-linked-list/1
geeksforgeeks||Reverse a linked list|E|https://www.geeksforgeeks.org/problems/reverse-a-linked-list/1
geeksforgeeks||Remove Duplicates from a Sorted Linked List|E|https://www.geeksforgeeks.org/problems/remove-duplicate-element-from-sorted-linked-list/1
geeksforgeeks||Delete without head pointer|M|https://www.geeksforgeeks.org/problems/delete-without-head-pointer/1
geeksforgeeks||Remove duplicates from an unsorted linked list|E|https://www.geeksforgeeks.org/problems/remove-duplicates-from-an-unsorted-linked-list/1
geeksforgeeks||Delete in a Singly Linked List|E|https://www.geeksforgeeks.org/problems/delete-a-node-in-single-linked-list/1
geeksforgeeks||Sort a linked list of 0s, 1s and 2s|M|https://www.geeksforgeeks.org/problems/given-a-linked-list-of-0s-1s-and-2s-sort-it/1
geeksforgeeks||Find length of Loop|M|https://www.geeksforgeeks.org/problems/find-length-of-loop/1
geeksforgeeks||Intersection Sorted Linked Lists|E|https://www.geeksforgeeks.org/problems/intersection-of-two-sorted-linked-lists/1
geeksforgeeks||Pairwise swap elements of a linked list|E|https://www.geeksforgeeks.org/problems/pairwise-swap-elements-of-a-linked-list-by-swapping-data/1
geeksforgeeks||Insert in Sorted Circular Linked List|M|https://www.geeksforgeeks.org/problems/sorted-insert-for-circular-linked-list/1
geeksforgeeks||Count Pairs whose sum is equal to X|E|https://www.geeksforgeeks.org/problems/count-pairs-whose-sum-is-equal-to-x/1
geeksforgeeks||Intersection of Two Linked Lists|E|https://www.geeksforgeeks.org/problems/intersection-of-two-linked-list/1
geeksforgeeks||Split a Linked List into two halves|E|https://www.geeksforgeeks.org/problems/split-a-circular-linked-list-into-two-halves/1
geeksforgeeks||Union of Two Linked Lists|M|https://www.geeksforgeeks.org/problems/union-of-two-linked-list/1
geeksforgeeks||Linked List Matrix|E|https://www.geeksforgeeks.org/problems/linked-list-matrix/1
geeksforgeeks||XOR Linked List|M|https://www.geeksforgeeks.org/problems/xor-linked-list/1
geeksforgeeks||Remove loop in Linked List|M|https://www.geeksforgeeks.org/problems/remove-loop-in-linked-list/1
geeksforgeeks||Intersection in Y Shaped Lists|M|https://www.geeksforgeeks.org/problems/intersection-point-in-y-shapped-linked-lists/1
geeksforgeeks||Palindrome Linked List|M|https://www.geeksforgeeks.org/problems/check-if-linked-list-is-pallindrome/1
geeksforgeeks||Rotate a Linked List|M|https://www.geeksforgeeks.org/problems/rotate-a-linked-list/1
geeksforgeeks||Merge two sorted linked lists|M|https://www.geeksforgeeks.org/problems/merge-two-sorted-linked-lists/1
geeksforgeeks||Delete nodes having greater value on right|E|https://www.geeksforgeeks.org/problems/delete-nodes-having-greater-value-on-right/1
geeksforgeeks||Merge Sort for Linked List|M|https://www.geeksforgeeks.org/problems/sort-a-linked-list/1
geeksforgeeks||Rearrange a linked list|M|https://www.geeksforgeeks.org/problems/rearrange-a-linked-list/1
geeksforgeeks||Prime List|M|https://www.geeksforgeeks.org/problems/prime-list--170646/1
geeksforgeeks||Longest Palindrome in Linked List|M|https://www.geeksforgeeks.org/problems/length-of-longest-palindrome-in-linked-list/1
geeksforgeeks||Reverse alternate nodes in Link List|M|https://www.geeksforgeeks.org/problems/given-a-linked-list-reverse-alternate-nodes-and-append-at-the-end/1
geeksforgeeks||Merge Sort on Doubly Linked List|H|https://www.geeksforgeeks.org/problems/merge-sort-on-doubly-linked-list/1
geeksforgeeks||Quick Sort on Linked List|M|https://www.geeksforgeeks.org/problems/quick-sort-on-linked-list/1
geeksforgeeks||QuickSort on Doubly Linked List|M|https://www.geeksforgeeks.org/problems/quicksort-on-doubly-linked-list/1
geeksforgeeks||Remove all occurences of duplicates in a linked list|M|https://www.geeksforgeeks.org/problems/remove-all-occurences-of-duplicates-in-a-linked-list/1
geeksforgeeks||Sort for Singly Linked List|M|https://www.geeksforgeeks.org/problems/insertion-sort-for-singly-linked-list/1
interviewbit||Reverse Alternate K Nodes|M|https://www.interviewbit.com/problems/reverse-alternate-k-nodes
leetcode|142|Linked List Cycle II|M|https://leetcode.com/problems/linked-list-cycle-ii
leetcode|430|Flatten a Multilevel Doubly Linked List|M|https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list
geeksforgeeks||Clone List with Next and Random|H|https://www.geeksforgeeks.org/problems/clone-a-linked-list-with-next-and-random-pointer/1
geeksforgeeks||Reorder List|H|https://www.geeksforgeeks.org/problems/reorder-list/1
geeksforgeeks||Reverse a sublist of a linked list|H|https://www.geeksforgeeks.org/problems/reverse-a-sublist-of-a-linked-list/1
leetcode|460|LFU Cache|H|https://leetcode.com/problems/lfu-cache
leetcode|1206|Design Skiplist|H|https://leetcode.com/problems/design-skiplist
geeksforgeeks||Subtraction in Linked List|H|https://www.geeksforgeeks.org/problems/subtraction-in-linked-list/1
geeksforgeeks||Given Only A Pointer To A Node To Be Deleted In A Singly Linked List How Do You Delete It|E|https://www.geeksforgeeks.org/given-only-a-pointer-to-a-node-to-be-deleted-in-a-singly-linked-list-how-do-you-delete-it/
geeksforgeeks||Sort A Linked List Of 0s 1s Or 2s|E|https://www.geeksforgeeks.org/sort-a-linked-list-of-0s-1s-or-2s/
geeksforgeeks||Multiply Two Numbers Represented Linked Lists|E|https://www.geeksforgeeks.org/multiply-two-numbers-represented-linked-lists/
geeksforgeeks||Detect And Remove Loop In A Linked List|E|https://www.geeksforgeeks.org/detect-and-remove-loop-in-a-linked-list/
geeksforgeeks||Write A Function To Get The Intersection Point Of Two Linked Lists|E|https://www.geeksforgeeks.org/write-a-function-to-get-the-intersection-point-of-two-linked-lists/
geeksforgeeks||Flatten A Linked List With Next And Child Pointers|E|https://www.geeksforgeeks.org/flatten-a-linked-list-with-next-and-child-pointers/
geeksforgeeks||Linked List in Zig-Zag fashion|M|https://www.geeksforgeeks.org/problems/linked-list-in-zig-zag-fashion/1
geeksforgeeks||Delete Nodes Which Have A Greater Value On Right Side|E|https://www.geeksforgeeks.org/delete-nodes-which-have-a-greater-value-on-right-side/
geeksforgeeks||Segregate Even And Odd Elements In A Linked List|E|https://www.geeksforgeeks.org/segregate-even-and-odd-elements-in-a-linked-list/
geeksforgeeks||Point To Next Higher Value Node In A Linked List With An Arbitrary Pointer|E|https://www.geeksforgeeks.org/point-to-next-higher-value-node-in-a-linked-list-with-an-arbitrary-pointer/
geeksforgeeks||Rearrange A Given Linked List In Place|E|https://www.geeksforgeeks.org/rearrange-a-given-linked-list-in-place/
geeksforgeeks||Sort Biotonic Doubly Linked List|E|https://www.geeksforgeeks.org/sort-biotonic-doubly-linked-list/
geeksforgeeks||Merge Sort For Linked List|E|https://www.geeksforgeeks.org/merge-sort-for-linked-list/
geeksforgeeks||Quicksort On Singly Linked List|E|https://www.geeksforgeeks.org/quicksort-on-singly-linked-list/
geeksforgeeks||Sum Of Two Linked Lists|E|https://www.geeksforgeeks.org/sum-of-two-linked-lists/
geeksforgeeks||Flattening a Linked List|M|https://www.geeksforgeeks.org/problems/flattening-a-linked-list/1
geeksforgeeks||A Linked List With Next And Arbit Pointer|E|https://www.geeksforgeeks.org/a-linked-list-with-next-and-arbit-pointer/
geeksforgeeks||Subtract Two Numbers Represented As Linked Lists|E|https://www.geeksforgeeks.org/subtract-two-numbers-represented-as-linked-lists/
# Linked List > Lec 1 : Learn 1D LinkedList
tuf||Introduction to LinkedList, learn about struct, and how is node represented|E|https://takeuforward.org/linked-list/linked-list-introduction
tuf||Inserting a node in LinkedList|E|https://takeuforward.org/plus/dsa/problems/insertion-at-the-head-of-ll
leetcode|237|Delete Node in a Linked List|M|https://leetcode.com/problems/delete-node-in-a-linked-list
tuf||Find the length of the linkedlist [learn traversal]|E|https://takeuforward.org/plus/dsa/problems/find-the-length-of-the-linked-list
tuf||Search an element in the LL|E|https://takeuforward.org/plus/dsa/problems/search-in-linked-list
# Linked List > Lec 2 : Learn Doubly LinkedList
tuf||Introduction to DLL, learn about struct, and how is node represented|E|https://takeuforward.org/plus/dsa/problems/introduction-to-doubly-ll
tuf||Insert a node in DLL|E|https://takeuforward.org/plus/dsa/problems/insert-node-before-head-in-dll
tuf||Delete a node in DLL|E|https://takeuforward.org/plus/dsa/problems/delete-head-of-dll
tuf||Reverse a DLL|E|https://takeuforward.org/plus/dsa/problems/reverse-a-doubly-linked-list
# Linked List > Lec 3 : Medium Problems of LL
leetcode|876|Middle of the Linked List|E|https://leetcode.com/problems/middle-of-the-linked-list
tuf||Length of Loop in LL|M|https://takeuforward.org/plus/dsa/problems/length-of-loop-in-ll
leetcode|234|Palindrome Linked List|E|https://leetcode.com/problems/palindrome-linked-list
leetcode|328|Odd Even Linked List|M|https://leetcode.com/problems/odd-even-linked-list
leetcode|2095|Delete the Middle Node of a Linked List|M|https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list
leetcode|148|Sort List|M|https://leetcode.com/problems/sort-list
tuf||Sort a LL of 0's 1's and 2's by changing links|M|https://takeuforward.org/plus/dsa/problems/sort-a-ll-of-0's-1's-and-2's
leetcode|160|Intersection of Two Linked Lists|E|https://leetcode.com/problems/intersection-of-two-linked-lists
tuf||Add 1 to a number represented by LL|M|https://takeuforward.org/plus/dsa/problems/add-one-to-a-number-represented-by-ll\
# Linked List > Lec 4 : Medium Problems of DLL
tuf||Delete all occurrences of a key in DLL|M|https://takeuforward.org/plus/dsa/problems/delete-all-occurrences-of-a-key-in-dll
tuf||Find pairs with given sum in DLL|E|https://takeuforward.org/plus/dsa/problems/find-pairs-with-given-sum-in-doubly-linked-list
tuf||Remove duplicates from sorted DLL|E|https://takeuforward.org/plus/dsa/problems/remove-duplicated-from-sorted-dll
# Linked List > Lec 5 : Hard Problems of LL
leetcode|61|Rotate List|M|https://leetcode.com/problems/rotate-list
tuf||Flattening of LL|M|https://takeuforward.org/plus/dsa/problems/flattening-of-ll
# Stack & Queue > General
leetcode|155|Min Stack|M|https://leetcode.com/problems/min-stack
leetcode|150|Evaluate Reverse Polish Notation|M|https://leetcode.com/problems/evaluate-reverse-polish-notation
leetcode|22|Generate Parentheses|M|https://leetcode.com/problems/generate-parentheses
leetcode|20|Valid Parentheses|E|https://leetcode.com/problems/valid-parentheses
leetcode|739|Daily Temperatures|M|https://leetcode.com/problems/daily-temperatures
leetcode|853|Car Fleet|M|https://leetcode.com/problems/car-fleet
leetcode|84|Largest Rectangle in Histogram|H|https://leetcode.com/problems/largest-rectangle-in-histogram
leetcode|703|Kth Largest Element in a Stream|E|https://leetcode.com/problems/kth-largest-element-in-a-stream
leetcode|1046|Last Stone Weight|E|https://leetcode.com/problems/last-stone-weight
leetcode|973|K Closest Points to Origin|M|https://leetcode.com/problems/k-closest-points-to-origin
leetcode|295|Find Median from Data Stream|H|https://leetcode.com/problems/find-median-from-data-stream
leetcode|215|Kth Largest Element in an Array|M|https://leetcode.com/problems/kth-largest-element-in-an-array
leetcode|621|Task Scheduler|M|https://leetcode.com/problems/task-scheduler
leetcode|355|Design Twitter|M|https://leetcode.com/problems/design-twitter
geeksforgeeks||Next Smaller Element|M|https://www.geeksforgeeks.org/problems/immediate-smaller-element1142/1
geeksforgeeks||Implement stack using array|M|https://www.geeksforgeeks.org/problems/implement-stack-using-array/1
geeksforgeeks||Stack using Linked List|E|https://www.geeksforgeeks.org/problems/implement-stack-using-linked-list/1
geeksforgeeks||Pairwise Consecutive Elements|E|https://www.geeksforgeeks.org/problems/pairwise-consecutive-elements/1
geeksforgeeks||Parenthesis Checker|E|https://www.geeksforgeeks.org/problems/parenthesis-checker2744/1
geeksforgeeks||Sort a stack|M|https://www.geeksforgeeks.org/problems/sort-a-stack/1
geeksforgeeks||Delete Mid of a Stack|E|https://www.geeksforgeeks.org/problems/delete-middle-element-of-a-stack/1
geeksforgeeks||Maximum Difference|M|https://www.geeksforgeeks.org/problems/maximum-difference-1587115620/1
geeksforgeeks||Print Bracket Number|E|https://www.geeksforgeeks.org/problems/print-bracket-number4058/1
geeksforgeeks||Max Score from Subarray Mins|M|https://www.geeksforgeeks.org/problems/max-sum-in-sub-arrays0824/1
geeksforgeeks||String Manipulation|E|https://www.geeksforgeeks.org/problems/string-manipulation3706/1
geeksforgeeks||Make the array beautiful|E|https://www.geeksforgeeks.org/problems/make-the-array-beautiful--170647/1
leetcode|496|Next Greater Element I|E|https://leetcode.com/problems/next-greater-element-i
leetcode|682|Baseball Game|E|https://leetcode.com/problems/baseball-game
leetcode|844|Backspace String Compare|E|https://leetcode.com/problems/backspace-string-compare
geeksforgeeks||Next Greater Element|M|https://www.geeksforgeeks.org/problems/next-larger-element-1587115620/1
geeksforgeeks||Get Min from Stack|M|https://www.geeksforgeeks.org/problems/get-minimum-element-from-stack/1
geeksforgeeks||The Celebrity Problem|M|https://www.geeksforgeeks.org/problems/the-celebrity-problem/1
geeksforgeeks||Smaller on Left|M|https://www.geeksforgeeks.org/problems/smallest-number-on-left3403/1
geeksforgeeks||Asteroid Collision|M|https://www.geeksforgeeks.org/problems/asteroid-collision/1
geeksforgeeks||Remove K Digits|M|https://www.geeksforgeeks.org/problems/remove-k-digits/1
geeksforgeeks||Valid Expression|M|https://www.geeksforgeeks.org/problems/valid-expression1025/1
geeksforgeeks||Max Equal sum of 3 Stacks|M|https://www.geeksforgeeks.org/problems/find-maximum-equal-sum-of-three-stacks/1
interviewbit||MAXSPPROD|M|https://www.interviewbit.com/problems/maxspprod
leetcode|394|Decode String|M|https://leetcode.com/problems/decode-string
interviewbit||Evaluate Expression|E|https://www.interviewbit.com/problems/evaluate-expression
interviewbit||Redundant Braces|E|https://www.interviewbit.com/problems/redundant-braces
leetcode|503|Next Greater Element II|M|https://leetcode.com/problems/next-greater-element-ii
leetcode|1006|Clumsy Factorial|M|https://leetcode.com/problems/clumsy-factorial
geeksforgeeks||Histogram Max Rectangular Area|H|https://www.geeksforgeeks.org/problems/maximum-rectangular-area-in-a-histogram-1587115620/1
geeksforgeeks||Max of min for every window size|H|https://www.geeksforgeeks.org/problems/maximum-of-minimum-for-every-window-size3453/1
geeksforgeeks||IPL 2021 - Final|H|https://www.geeksforgeeks.org/problems/ipl-2021-final--141634/1
geeksforgeeks||IPL 2021 - Match Day 6 - Semi Final|H|https://www.geeksforgeeks.org/problems/ipl-2021-match-day-6-semi-final--141634/1
interviewbit||Rain Water Trapped|H|https://www.interviewbit.com/problems/rain-water-trapped
interviewbit||Simplify Directory Path|M|https://www.interviewbit.com/problems/simplify-directory-path
leetcode|224|Basic Calculator|H|https://leetcode.com/problems/basic-calculator
leetcode|321|Create Maximum Number|H|https://leetcode.com/problems/create-maximum-number
leetcode|591|Tag Validator|H|https://leetcode.com/problems/tag-validator
leetcode|768|Max Chunks To Make Sorted II|H|https://leetcode.com/problems/max-chunks-to-make-sorted-ii
geeksforgeeks||Queue Push & Pop|E|https://www.geeksforgeeks.org/problems/queue-designer/1
geeksforgeeks||Queue Reversal|E|https://www.geeksforgeeks.org/problems/queue-reversal/1
geeksforgeeks||Queue Using Array|E|https://www.geeksforgeeks.org/problems/implement-queue-using-array/1
geeksforgeeks||Queue using Linked List|E|https://www.geeksforgeeks.org/problems/implement-queue-using-linked-list/1
geeksforgeeks||Generate Binary Numbers|E|https://www.geeksforgeeks.org/problems/generate-binary-numbers-1587115620/1
geeksforgeeks||Stack using Queue|M|https://www.geeksforgeeks.org/problems/stack-using-two-queues/1
geeksforgeeks||Queue using two Stacks|E|https://www.geeksforgeeks.org/problems/queue-using-two-stacks/1
geeksforgeeks||Reverse first K of a Queue|E|https://www.geeksforgeeks.org/problems/reverse-first-k-elements-of-queue/1
geeksforgeeks||Deque Implementations|E|https://www.geeksforgeeks.org/problems/deque-implementations/1
geeksforgeeks||Next Right Node|E|https://www.geeksforgeeks.org/problems/next-right-node/1
leetcode|387|First Unique Character in a String|E|https://leetcode.com/problems/first-unique-character-in-a-string
leetcode|933|Number of Recent Calls|E|https://leetcode.com/problems/number-of-recent-calls
leetcode|2073|Time Needed to Buy Tickets|E|https://leetcode.com/problems/time-needed-to-buy-tickets
geeksforgeeks||Stream First Non-repeating|M|https://www.geeksforgeeks.org/problems/first-non-repeating-character-in-a-stream1216/1
geeksforgeeks||Gas Station|M|https://www.geeksforgeeks.org/problems/circular-tour-1587115620/1
geeksforgeeks||Count the Reversals|M|https://www.geeksforgeeks.org/problems/count-the-reversals0401/1
geeksforgeeks||Validate Stack Operations|M|https://www.geeksforgeeks.org/problems/stack-permutations/1
geeksforgeeks||Operations on PriorityQueue|E|https://www.geeksforgeeks.org/problems/operations-on-priorityqueue/1
leetcode|641|Design Circular Deque|M|https://leetcode.com/problems/design-circular-deque
interviewbit||First non-repeating character in a stream of characters|M|https://www.interviewbit.com/problems/first-non-repeating-character-in-a-stream-of-characters
interviewbit||Sliding Window Maximum|M|https://www.interviewbit.com/problems/sliding-window-maximum
leetcode|936|Stamping The Sequence|H|https://leetcode.com/problems/stamping-the-sequence
leetcode|995|Minimum Number of K Consecutive Bit Flips|H|https://leetcode.com/problems/minimum-number-of-k-consecutive-bit-flips
leetcode|2444|Count Subarrays With Fixed Bounds|H|https://leetcode.com/problems/count-subarrays-with-fixed-bounds
geeksforgeeks||Two Stacks in an Array|M|https://www.geeksforgeeks.org/problems/implement-two-stacks-in-an-array/1
geeksforgeeks||Stack Set 4 Evaluation Postfix Expression|E|https://www.geeksforgeeks.org/stack-set-4-evaluation-postfix-expression/
leetcode|225|Implement Stack using Queues|E|https://leetcode.com/problems/implement-stack-using-queues
geeksforgeeks||Implement Stack Queue Using Deque|E|https://www.geeksforgeeks.org/implement-stack-queue-using-deque/
geeksforgeeks||Design A Stack With Find Middle Operation|E|https://www.geeksforgeeks.org/design-a-stack-with-find-middle-operation/
geeksforgeeks||Stack Set 2 Infix To Postfix|E|https://www.geeksforgeeks.org/stack-set-2-infix-to-postfix/
geeksforgeeks||Design And Implement Special Stack Data Structure|E|https://www.geeksforgeeks.org/design-and-implement-special-stack-data-structure/
geeksforgeeks||Length Of The Longest Valid Substring|E|https://www.geeksforgeeks.org/length-of-the-longest-valid-substring/
geeksforgeeks||Find Expression Duplicate Parenthesis Not|E|https://www.geeksforgeeks.org/find-expression-duplicate-parenthesis-not/
geeksforgeeks||Stack Permutations Check If An Array Is Stack Permutation Of Other|E|https://www.geeksforgeeks.org/stack-permutations-check-if-an-array-is-stack-permutation-of-other/
geeksforgeeks||Count Natural Numbers Whose Permutation Greater Number|E|https://www.geeksforgeeks.org/count-natural-numbers-whose-permutation-greater-number/
geeksforgeeks||Sort A Stack Using Recursion|E|https://www.geeksforgeeks.org/sort-a-stack-using-recursion/
geeksforgeeks||Queue Based Approach For First Non Repeating Character In A Stream|E|https://www.geeksforgeeks.org/queue-based-approach-for-first-non-repeating-character-in-a-stream/
geeksforgeeks||Distance of nearest cell having 1|M|https://www.geeksforgeeks.org/problems/distance-of-nearest-cell-having-1-1587115620/1
geeksforgeeks||Next Smaller Element|E|https://www.geeksforgeeks.org/next-smaller-element/
geeksforgeeks||Efficiently Implement K Stacks Single Array|E|https://www.geeksforgeeks.org/efficiently-implement-k-stacks-single-array/
geeksforgeeks||Iterative Tower Of Hanoi|E|https://www.geeksforgeeks.org/iterative-tower-of-hanoi/
geeksforgeeks||Find The Maximum Of Minimums For Every Window Size In A Given Array|E|https://www.geeksforgeeks.org/find-the-maximum-of-minimums-for-every-window-size-in-a-given-array/
geeksforgeeks||Lru Cache Implementation|E|https://www.geeksforgeeks.org/lru-cache-implementation/
geeksforgeeks||Find A Tour That Visits All Stations|E|https://www.geeksforgeeks.org/find-a-tour-that-visits-all-stations/
# Stack & Queue > Lec 1 : Learning
tuf||Implement Stack using Arrays|E|https://takeuforward.org/plus/dsa/problems/implement-stack-using-arrays
tuf||Implement Queue using Arrays|E|https://takeuforward.org/plus/dsa/problems/implement-queue-using-arrays
leetcode|232|Implement Queue using Stacks|E|https://leetcode.com/problems/implement-queue-using-stacks
tuf||Implement stack using Linkedlist|E|https://takeuforward.org/plus/dsa/problems/implement-stack-using-linkedlist
tuf||Implement queue using Linkedlist|E|https://takeuforward.org/plus/dsa/problems/implement-queue-using-linkedlist
# Stack & Queue > Lec 2 : Prefix, Infix, PostFix Conversion Problems
tuf||Infix to Postfix Conversion using Stack|M|https://takeuforward.org/plus/dsa/problems/infix-to-postfix-conversion
tuf||Prefix to Infix Conversion|M|https://takeuforward.org/plus/dsa/problems/prefix-to-infix-conversion
tuf||Prefix to Postfix Conversion|M|https://takeuforward.org/plus/dsa/problems/prefix-to-postfix-conversion
tuf||Postfix to Prefix Conversion|M|https://takeuforward.org/plus/dsa/problems/postfix-to-prefix-conversion
hackerrank||Postfix to Infix|E|https://www.hackerrank.com/contests/ds-day-10/challenges/ques-14-d10/problem
# Stack & Queue > Lec 3 : Monotonic Stack/Queue Problems [VVV. Imp]
interviewbit||Next Smaller Element|E|https://www.interviewbit.com/problems/nearest-smaller-element
tuf||Number of NGEs to the right|M|https://takeuforward.org/plus/dsa/problems/number-of-greater-elements-to-the-right
leetcode|907|Sum of Subarray Minimums|M|https://leetcode.com/problems/sum-of-subarray-minimums
leetcode|735|Asteroid Collision|M|https://leetcode.com/problems/asteroid-collision
leetcode|2104|Sum of Subarray Ranges|M|https://leetcode.com/problems/sum-of-subarray-ranges
leetcode|402|Remove K Digits|M|https://leetcode.com/problems/remove-k-digits
leetcode|85|Maximal Rectangle|H|https://leetcode.com/problems/maximal-rectangle
# Stack & Queue > Lec 4 : Implementation Problems
leetcode|901|Online Stock Span|M|https://leetcode.com/problems/online-stock-span
tuf||The Celebrity Problem|M|https://takeuforward.org/plus/dsa/problems/word-break
# Trees & BST > General
leetcode|226|Invert Binary Tree|E|https://leetcode.com/problems/invert-binary-tree
leetcode|104|Maximum Depth of Binary Tree|E|https://leetcode.com/problems/maximum-depth-of-binary-tree
leetcode|543|Diameter of Binary Tree|E|https://leetcode.com/problems/diameter-of-binary-tree
leetcode|110|Balanced Binary Tree|E|https://leetcode.com/problems/balanced-binary-tree
leetcode|100|Same Tree|E|https://leetcode.com/problems/same-tree
leetcode|572|Subtree of Another Tree|E|https://leetcode.com/problems/subtree-of-another-tree
leetcode|235|Lowest Common Ancestor of a Binary Search Tree|M|https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree
leetcode|102|Binary Tree Level Order Traversal|M|https://leetcode.com/problems/binary-tree-level-order-traversal
leetcode|199|Binary Tree Right Side View|M|https://leetcode.com/problems/binary-tree-right-side-view
leetcode|1448|Count Good Nodes in Binary Tree|M|https://leetcode.com/problems/count-good-nodes-in-binary-tree
leetcode|98|Validate Binary Search Tree|M|https://leetcode.com/problems/validate-binary-search-tree
leetcode|230|Kth Smallest Element in a BST|M|https://leetcode.com/problems/kth-smallest-element-in-a-bst
leetcode|105|Construct Binary Tree from Preorder and Inorder Traversal|M|https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal
leetcode|124|Binary Tree Maximum Path Sum|H|https://leetcode.com/problems/binary-tree-maximum-path-sum
leetcode|297|Serialize and Deserialize Binary Tree|H|https://leetcode.com/problems/serialize-and-deserialize-binary-tree
geeksforgeeks||Inorder Traversal|E|https://www.geeksforgeeks.org/problems/inorder-traversal/1
geeksforgeeks||Preorder Traversal|E|https://www.geeksforgeeks.org/problems/preorder-traversal/1
geeksforgeeks||Postorder Traversal|E|https://www.geeksforgeeks.org/problems/postorder-traversal/1
geeksforgeeks||Count Leaves in Binary Tree|E|https://www.geeksforgeeks.org/problems/count-leaves-in-binary-tree/1
geeksforgeeks||Size of Binary Tree|E|https://www.geeksforgeeks.org/problems/size-of-binary-tree/1
geeksforgeeks||Sum of Binary Tree|E|https://www.geeksforgeeks.org/problems/sum-of-binary-tree/1
geeksforgeeks||Count Non-Leaf Nodes in Tree|E|https://www.geeksforgeeks.org/problems/count-non-leaf-nodes-in-tree/1
geeksforgeeks||Left View of Binary Tree|E|https://www.geeksforgeeks.org/problems/left-view-of-binary-tree/1
geeksforgeeks||Right View of Binary Tree|E|https://www.geeksforgeeks.org/problems/right-view-of-binary-tree/1
geeksforgeeks||Height of Binary Tree|E|https://www.geeksforgeeks.org/problems/height-of-binary-tree/1
geeksforgeeks||Root to leaf paths sum|M|https://www.geeksforgeeks.org/problems/root-to-leaf-paths-sum/1
geeksforgeeks||Balanced Tree Check|E|https://www.geeksforgeeks.org/problems/check-for-balanced-tree/1
geeksforgeeks||Identical Trees|E|https://www.geeksforgeeks.org/problems/determine-if-two-trees-are-identical/1
geeksforgeeks||Level order traversal|M|https://www.geeksforgeeks.org/problems/level-order-traversal/1
geeksforgeeks||Level Order in spiral form|E|https://www.geeksforgeeks.org/problems/level-order-traversal-in-spiral-form/1
geeksforgeeks||Mirror Tree|E|https://www.geeksforgeeks.org/problems/mirror-tree/1
geeksforgeeks||Nodes without a Sibling|E|https://www.geeksforgeeks.org/problems/print-all-nodes-that-dont-have-sibling/1
geeksforgeeks||Maximum Depth Of Binary Tree|E|https://www.geeksforgeeks.org/problems/maximum-depth-of-binary-tree/1
geeksforgeeks||Shortest distance in infinite tree|E|https://www.geeksforgeeks.org/problems/find-the-distance-between-two-nodes4402/1
geeksforgeeks||Largest value in each level|E|https://www.geeksforgeeks.org/problems/largest-value-in-each-level/1
geeksforgeeks||Perfect Binary Tree|E|https://www.geeksforgeeks.org/problems/perfect-binary-tree/1
geeksforgeeks||Nodes at Odd Levels|E|https://www.geeksforgeeks.org/problems/nodes-at-odd-levels/1
geeksforgeeks||Remove Half Nodes|E|https://www.geeksforgeeks.org/problems/remove-half-nodes/1
geeksforgeeks||Parent of Max GCD Siblings in a Binary Tree|E|https://www.geeksforgeeks.org/problems/find-the-node-with-maximum-gcd-of-the-siblings-of-a-binary-tree/1
geeksforgeeks||Maximum Node Level|E|https://www.geeksforgeeks.org/problems/maximum-node-level/1
geeksforgeeks||Deletion in a Binary Tree|E|https://www.geeksforgeeks.org/problems/deletion-in-a-binary-tree/1
geeksforgeeks||Check if two Nodes are Cousins|M|https://www.geeksforgeeks.org/problems/check-if-two-nodes-are-cousins/1
interviewbit||Vertical Order traversal of Binary Tree|E|https://www.interviewbit.com/problems/vertical-order-traversal-of-binary-tree
interviewbit||Diagonal Traversal|M|https://www.interviewbit.com/problems/diagonal-traversal
interviewbit||Flatten Binary Tree to Linked List|H|https://www.interviewbit.com/problems/flatten-binary-tree-to-linked-list
interviewbit||Merge two Binary Tree|E|https://www.interviewbit.com/problems/merge-two-binary-tree
interviewbit||Maximum Edge Removal|M|https://www.interviewbit.com/problems/maximum-edge-removal
interviewbit||Populate Next Right Pointers Tree|H|https://www.interviewbit.com/problems/populate-next-right-pointers-tree
interviewbit||Burn a Tree|M|https://www.interviewbit.com/problems/burn-a-tree
geeksforgeeks||Tree Boundary Traversal|M|https://www.geeksforgeeks.org/problems/boundary-traversal-of-binary-tree/1
geeksforgeeks||Diameter of a Binary Tree|M|https://www.geeksforgeeks.org/problems/diameter-of-binary-tree/1
geeksforgeeks||Sum Tree|M|https://www.geeksforgeeks.org/problems/sum-tree/1
geeksforgeeks||Top View of Binary Tree|M|https://www.geeksforgeeks.org/problems/top-view-of-binary-tree/1
geeksforgeeks||Bottom View of Binary Tree|M|https://www.geeksforgeeks.org/problems/bottom-view-of-binary-tree/1
geeksforgeeks||LCA in Binary Tree|M|https://www.geeksforgeeks.org/problems/lowest-common-ancestor-in-a-binary-tree/1
geeksforgeeks||Maximum difference between node and its ancestor|M|https://www.geeksforgeeks.org/problems/maximum-difference-between-node-and-its-ancestor/1
geeksforgeeks||Serialize and deserialize a binary tree|H|https://www.geeksforgeeks.org/problems/serialize-and-deserialize-a-binary-tree/1
geeksforgeeks||Maximum Non-Adjacent Nodes Sum|M|https://www.geeksforgeeks.org/problems/maximum-sum-of-non-adjacent-nodes/1
geeksforgeeks||Foldable Binary Tree|M|https://www.geeksforgeeks.org/problems/foldable-binary-tree/1
geeksforgeeks||Construct Binary Tree from Parent Array|M|https://www.geeksforgeeks.org/problems/construct-binary-tree-from-parent-array/1
geeksforgeeks||Linked List to Binary Tree|M|https://www.geeksforgeeks.org/problems/make-binary-tree/1
geeksforgeeks||Check Mirror in N-ary tree|M|https://www.geeksforgeeks.org/problems/check-mirror-in-n-ary-tree1528/1
geeksforgeeks||Iterative Inorder|M|https://www.geeksforgeeks.org/problems/inorder-traversal-iterative/1
geeksforgeeks||Iterative Postorder|M|https://www.geeksforgeeks.org/problems/postorder-traversal-iterative/1
geeksforgeeks||Print Nodes having K leaves|M|https://www.geeksforgeeks.org/problems/print-nodes-having-k-leaves/1
geeksforgeeks||Print Binary Tree levels in sorted order|M|https://www.geeksforgeeks.org/problems/print-binary-tree-levels-in-sorted-order3241/1
geeksforgeeks||Nodes at given distance in binary tree|H|https://www.geeksforgeeks.org/problems/nodes-at-given-distance-in-binary-tree/1
geeksforgeeks||Burning Tree|H|https://www.geeksforgeeks.org/problems/burning-tree/1
geeksforgeeks||Check if all levels of two trees are anagrams or not|M|https://www.geeksforgeeks.org/problems/check-if-all-levels-of-two-trees-are-anagrams-or-not/1
geeksforgeeks||Binary Tree to DLL|H|https://www.geeksforgeeks.org/problems/binary-tree-to-dll/1
geeksforgeeks||Max Path Sum 2 Special Nodes|H|https://www.geeksforgeeks.org/problems/maximum-path-sum/1
geeksforgeeks||Scrambled String|H|https://www.geeksforgeeks.org/problems/scrambled-string/1
geeksforgeeks||Check Tree Traversal|H|https://www.geeksforgeeks.org/problems/check-tree-traversal--141628/1
geeksforgeeks||Corona Vaccine|H|https://www.geeksforgeeks.org/problems/corona-vaccine--141631/1
leetcode|1028|Recover a Tree From Preorder Traversal|H|https://leetcode.com/problems/recover-a-tree-from-preorder-traversal
geeksforgeeks||Search a node in BST|E|https://www.geeksforgeeks.org/problems/search-a-node-in-bst/1
geeksforgeeks||Minimum element in BST|E|https://www.geeksforgeeks.org/problems/minimum-element-in-bst/1
geeksforgeeks||Check for BST|M|https://www.geeksforgeeks.org/problems/check-for-bst/1
geeksforgeeks||Insert a node in a BST|E|https://www.geeksforgeeks.org/problems/insert-a-node-in-a-bst/1
geeksforgeeks||Kth largest element in BST|E|https://www.geeksforgeeks.org/problems/kth-largest-element-in-bst/1
geeksforgeeks||Inorder Traversal and BST|E|https://www.geeksforgeeks.org/problems/inorder-traversal-and-bst5855/1
geeksforgeeks||Binary Tree to BST|E|https://www.geeksforgeeks.org/problems/binary-tree-to-bst/1
geeksforgeeks||Median of BST|M|https://www.geeksforgeeks.org/problems/median-of-bst/1
interviewbit||Kth Smallest Element In Tree|M|https://www.interviewbit.com/problems/kth-smallest-element-in-tree
interviewbit||BST Iterator|H|https://www.interviewbit.com/problems/bst-iterator
interviewbit||2-Sum Binary Tree|H|https://www.interviewbit.com/problems/2sum-binary-tree
geeksforgeeks||Find Common Nodes in two BSTs|M|https://www.geeksforgeeks.org/problems/print-common-nodes-in-bst/1
geeksforgeeks||Array to BST|M|https://www.geeksforgeeks.org/problems/array-to-bst4443/1
geeksforgeeks||Inorder Successor in BST|E|https://www.geeksforgeeks.org/problems/inorder-successor-in-bst/1
geeksforgeeks||BST Keys in a Range|E|https://www.geeksforgeeks.org/problems/print-bst-elements-in-given-range/1
geeksforgeeks||BST with Dead End|M|https://www.geeksforgeeks.org/problems/check-whether-bst-contains-dead-end/1
geeksforgeeks||Find Sum Pairs Across Two BSTs|E|https://www.geeksforgeeks.org/problems/brothers-from-different-root/1
geeksforgeeks||Sum of k smallest elements in BST|E|https://www.geeksforgeeks.org/problems/sum-of-k-smallest-elements-in-bst3029/1
leetcode|783|Minimum Distance Between BST Nodes|E|https://leetcode.com/problems/minimum-distance-between-bst-nodes
geeksforgeeks||Normal BST to Balanced BST|M|https://www.geeksforgeeks.org/problems/normal-bst-to-balanced-bst/1
geeksforgeeks||Construct BST from Postorder|E|https://www.geeksforgeeks.org/problems/construct-bst-from-post-order/1
interviewbit||Recover Binary Search Tree|H|https://www.interviewbit.com/problems/recover-binary-search-tree
interviewbit||Valid BST from Preorder|M|https://www.interviewbit.com/problems/valid-bst-from-preorder
geeksforgeeks||k-th Smallest in BST|M|https://www.geeksforgeeks.org/problems/find-k-th-smallest-element-in-bst/1
geeksforgeeks||Delete a node from BST|M|https://www.geeksforgeeks.org/problems/delete-a-node-from-bst/1
geeksforgeeks||Largest BST|M|https://www.geeksforgeeks.org/problems/largest-bst/1
geeksforgeeks||Predecessor and Successor|M|https://www.geeksforgeeks.org/problems/predecessor-and-successor/1
geeksforgeeks||Preorder to BST|M|https://www.geeksforgeeks.org/problems/preorder-to-postorder4423/1
geeksforgeeks||Closest in BST|M|https://www.geeksforgeeks.org/problems/find-the-closest-element-in-bst/1
geeksforgeeks||Ceil in BST|M|https://www.geeksforgeeks.org/problems/implementing-ceil-in-bst/1
geeksforgeeks||Preorder Traversal and BST|M|https://www.geeksforgeeks.org/problems/preorder-traversal-and-bst4006/1
geeksforgeeks||Bheem Wants Ladoos|M|https://www.geeksforgeeks.org/problems/bheem-wants-ladoos--170647/1
geeksforgeeks||Minimum Absolute Difference In BST|M|https://www.geeksforgeeks.org/problems/minimum-absolute-difference-in-bst-1665139652/1
geeksforgeeks||Valentine Sum|M|https://www.geeksforgeeks.org/problems/valentine-sum--141631/1
geeksforgeeks||Pairs violating the BST property|M|https://www.geeksforgeeks.org/problems/pairs-violating-bst-property--212515/1
geeksforgeeks||Remove BST keys outside given range|M|https://www.geeksforgeeks.org/problems/remove-bst-keys-outside-given-range/1
geeksforgeeks||Print leaf nodes from preorder traversal of BST|M|https://www.geeksforgeeks.org/problems/print-leaf-nodes-from-preorder-traversal-of-bst2657/1
geeksforgeeks||Delete nodes greater than k|M|https://www.geeksforgeeks.org/problems/delete-nodes-greater-than-k/1
leetcode|1382|Balance a Binary Search Tree|M|https://leetcode.com/problems/balance-a-binary-search-tree
geeksforgeeks||Merge two BST 's|M|https://www.geeksforgeeks.org/problems/merge-two-bst-s/1
geeksforgeeks||Fixing Two nodes of a BST|H|https://www.geeksforgeeks.org/problems/fixed-two-nodes-of-a-bst/1
geeksforgeeks||Fixing Two swapped nodes of a BST|H|https://www.geeksforgeeks.org/problems/fixing-two-swapped-nodes-of-a-bst--170646/1
geeksforgeeks||Sorted Linked List to BST|H|https://www.geeksforgeeks.org/problems/sorted-list-to-bst/1
geeksforgeeks||Shortest Range In BST|H|https://www.geeksforgeeks.org/problems/shortest-range-in-bst--141631/1
geeksforgeeks||XOR of a given range|E|https://www.geeksforgeeks.org/problems/xor-of-a-given-range/1
geeksforgeeks||Maximum prefix sum for a given range|E|https://www.geeksforgeeks.org/problems/maximum-prefix-sum-for-a-given-range0227/1
geeksforgeeks||Range Minimum Query|M|https://www.geeksforgeeks.org/problems/range-minimum-query/1
geeksforgeeks||Array Sum Excluding Subarrays|M|https://www.geeksforgeeks.org/problems/nitika-and-her-queries4804/1
geeksforgeeks||Smallest Subarray GCD|M|https://www.geeksforgeeks.org/problems/smallest-sub-array4107/1
geeksforgeeks||Element left after performing alternate OR & XOR operation|M|https://www.geeksforgeeks.org/problems/element-left-after-performing-alternate-or-xor-operation5106/1
geeksforgeeks||Array Partition|H|https://www.geeksforgeeks.org/problems/array-partition/1
geeksforgeeks||Akku and Arrays|H|https://www.geeksforgeeks.org/problems/akku-and-arrays4452/1
geeksforgeeks||Greater or Less|H|https://www.geeksforgeeks.org/problems/greater-or-less--170646/1
leetcode|307|Range Sum Query - Mutable|M|https://leetcode.com/problems/range-sum-query-mutable
leetcode|1395|Count Number of Teams|M|https://leetcode.com/problems/count-number-of-teams
leetcode|1505|Minimum Possible Integer After at Most K Adjacent Swaps On Digits|H|https://leetcode.com/problems/minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits
leetcode|2552|Count Increasing Quadruplets|H|https://leetcode.com/problems/count-increasing-quadruplets
geeksforgeeks||Reverse Level Order Traversal|E|https://www.geeksforgeeks.org/problems/reverse-level-order-traversal/1
geeksforgeeks||ZigZag Tree Traversal|M|https://www.geeksforgeeks.org/problems/zigzag-tree-traversal/1
geeksforgeeks||Create A Mirror Tree From The Given Binary Tree|E|https://www.geeksforgeeks.org/create-a-mirror-tree-from-the-given-binary-tree/
geeksforgeeks||Leaves at Same Level or Not|E|https://www.geeksforgeeks.org/problems/leaf-at-same-level/1
geeksforgeeks||Transform to Sum Tree|E|https://www.geeksforgeeks.org/problems/transform-to-sum-tree/1
geeksforgeeks||Isomorphic Trees|M|https://www.geeksforgeeks.org/problems/check-if-tree-is-isomorphic/1
geeksforgeeks||Diagonal Tree Traversal|M|https://www.geeksforgeeks.org/problems/diagonal-traversal-of-binary-tree/1
geeksforgeeks||Construct Binary Tree String Bracket Representation|E|https://www.geeksforgeeks.org/construct-binary-tree-string-bracket-representation/
geeksforgeeks||Minimum Swap Required Convert Binary Tree Binary Search Tree|E|https://www.geeksforgeeks.org/minimum-swap-required-convert-binary-tree-binary-search-tree/#:~:text=Given%20the%20array%20representation%20of,it%20into%20Binary%20Search%20Tree.&text=Swap%201%3A%20Swap%20node%208,node%209%20with%20node%2010.
geeksforgeeks||Duplicate Subtree|M|https://www.geeksforgeeks.org/problems/duplicate-subtree-in-binary-tree/1
geeksforgeeks||Check Given Graph Tree|E|https://www.geeksforgeeks.org/check-given-graph-tree/#:~:text=Since%20the%20graph%20is%20undirected,graph%20is%20connected%2C%20otherwise%20not.
geeksforgeeks||Min distance between two given nodes of a Binary Tree|H|https://www.geeksforgeeks.org/problems/min-distance-between-two-given-nodes-of-a-binary-tree/1
geeksforgeeks||Duplicate Subtrees|M|https://www.geeksforgeeks.org/problems/duplicate-subtrees/1
geeksforgeeks||Kth Ancestor Node Binary Tree Set 2|E|https://www.geeksforgeeks.org/kth-ancestor-node-binary-tree-set-2/
geeksforgeeks||Print K Sum Paths Binary Tree|E|https://www.geeksforgeeks.org/print-k-sum-paths-binary-tree/
geeksforgeeks||Binary Search Tree Set 1 Search And Insertion|E|https://www.geeksforgeeks.org/binary-search-tree-set-1-search-and-insertion/
leetcode|450|Delete Node in a BST|M|https://leetcode.com/problems/delete-node-in-a-bst
geeksforgeeks||Flatten Bst To Sorted List Increasing Order|E|https://www.geeksforgeeks.org/flatten-bst-to-sorted-list-increasing-order/
geeksforgeeks||Count BST nodes that lie in a given range|M|https://www.geeksforgeeks.org/problems/count-bst-nodes-that-lie-in-a-given-range/1
geeksforgeeks||Populate Inorder Successor for all nodes|M|https://www.geeksforgeeks.org/problems/populate-inorder-successor-for-all-nodes/1
geeksforgeeks||Convert Normal Bst Balanced Bst|E|https://www.geeksforgeeks.org/convert-normal-bst-balanced-bst/
geeksforgeeks||Merge Two Balanced Binary Search Trees|E|https://www.geeksforgeeks.org/merge-two-balanced-binary-search-trees/
geeksforgeeks||Given N Appointments Find Conflicting Appointments|E|https://www.geeksforgeeks.org/given-n-appointments-find-conflicting-appointments/
geeksforgeeks||Replace every element with the least greater element on its right|M|https://www.geeksforgeeks.org/problems/replace-every-element-with-the-least-greater-element-on-its-right/1
geeksforgeeks||Construct Bst From Given Preorder Traversa|E|https://www.geeksforgeeks.org/construct-bst-from-given-preorder-traversa/
geeksforgeeks||Find Median Bst Time O1 Space|E|https://www.geeksforgeeks.org/find-median-bst-time-o1-space/
geeksforgeeks||Largest Bst Binary Tree Set 2|E|https://www.geeksforgeeks.org/largest-bst-binary-tree-set-2/
leetcode|303|Range Sum Query - Immutable|E|https://leetcode.com/problems/range-sum-query-immutable
leetcode|1649|Create Sorted Array through Instructions|H|https://leetcode.com/problems/create-sorted-array-through-instructions
leetcode|327|Count of Range Sum|H|https://leetcode.com/problems/count-of-range-sum
leetcode|315|Count of Smaller Numbers After Self|H|https://leetcode.com/problems/count-of-smaller-numbers-after-self
# Trees & BST > Lec 1 : Traversals
tuf||Introduction to Trees|E|https://takeuforward.org/binary-tree/introduction-to-trees/
tuf||Binary Tree Representation in C++|E|https://takeuforward.org/binary-tree/binary-tree-representation-in-c/
tuf||Binary Tree Representation in Java|E|https://takeuforward.org/binary-tree/binary-tree-representation-in-java/
tuf||Binary Tree Traversals in Binary Tree|E|https://takeuforward.org/binary-tree/binary-tree-traversal-inorder-preorder-postorder/
leetcode|144|Binary Tree Preorder Traversal|E|https://leetcode.com/problems/binary-tree-preorder-traversal
leetcode|94|Binary Tree Inorder Traversal|E|https://leetcode.com/problems/binary-tree-inorder-traversal
leetcode|145|Binary Tree Postorder Traversal|E|https://leetcode.com/problems/binary-tree-postorder-traversal
tuf||Preorder, Inorder, and Postorder Traversal in one Traversal|M|https://takeuforward.org/plus/dsa/problems/pre,-post,-inorder-in-one-traversal
# Trees & BST > Lec 2 : Medium Problems
leetcode|103|Binary Tree Zigzag Level Order Traversal|M|https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal
leetcode|545|Boundary of Binary Tree|M|https://leetcode.com/problems/boundary-of-binary-tree
leetcode|987|Vertical Order Traversal of a Binary Tree|H|https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree
tuf||Top View of Binary Tree|M|https://takeuforward.org/plus/dsa/problems/top-view-of-bt
tuf||Bottom View of Binary Tree|M|https://takeuforward.org/plus/dsa/problems/bottom-view-of-bt
leetcode|101|Symmetric Tree|E|https://leetcode.com/problems/symmetric-tree
# Trees & BST > Lec 3: Hard Problems
tuf||Root to Node Path in Binary Tree|M|https://takeuforward.org/plus/dsa/problems/print-root-to-note-path-in-bt
leetcode|236|Lowest Common Ancestor of a Binary Tree|M|https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree
leetcode|662|Maximum Width of Binary Tree|M|https://leetcode.com/problems/maximum-width-of-binary-tree
tuf||Check for Children Sum Property|M|https://takeuforward.org/plus/dsa/problems/children-sum-property-in-binary-tree
leetcode|863|All Nodes Distance K in Binary Tree|M|https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree
tuf||Minimum time taken to BURN the Binary Tree from a Node|H|https://takeuforward.org/plus/dsa/problems/minimum-time-taken-to-burn-the-bt-from-a-given-node
leetcode|222|Count Complete Tree Nodes|E|https://leetcode.com/problems/count-complete-tree-nodes
tuf||Requirements needed to construct a Unique Binary Tree Theory|E|https://takeuforward.org/plus/dsa/problems/requirements-needed-to-construct-a-unique-bt
leetcode|106|Construct Binary Tree from Inorder and Postorder Traversal|M|https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal
leetcode|114|Flatten Binary Tree to Linked List|M|https://leetcode.com/problems/flatten-binary-tree-to-linked-list
# Trees & BST > Lec 1 : Concepts
tuf||Introduction to Binary Search Tree|E|https://takeuforward.org/binary-search-tree/introduction-to-binary-search-trees/
leetcode|700|Search in a Binary Search Tree|E|https://leetcode.com/problems/search-in-a-binary-search-tree
hackerrank||Find Min/Max in BST|E|https://www.hackerrank.com/contests/17cs1102/challenges/9a-implement-binary-search-tree
# Trees & BST > Lec 2 : Practice Problems
tuf||Ceil in a Binary Search Tree|M|https://takeuforward.org/plus/dsa/problems/floor-and-ceil-in-a-bst
leetcode|701|Insert into a Binary Search Tree|M|https://leetcode.com/problems/insert-into-a-binary-search-tree
leetcode|1008|Construct Binary Search Tree from Preorder Traversal|M|https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal
leetcode|285|Inorder Successor in BST|M|https://leetcode.com/problems/inorder-successor-in-bst
leetcode|173|Binary Search Tree Iterator|M|https://leetcode.com/problems/binary-search-tree-iterator
leetcode|653|Two Sum IV - Input is a BST|E|https://leetcode.com/problems/two-sum-iv-input-is-a-bst
leetcode|99|Recover Binary Search Tree|M|https://leetcode.com/problems/recover-binary-search-tree
tuf||Largest BST in Binary Tree|M|https://takeuforward.org/plus/dsa/problems/largest-bst-in-binary-tree
# Heaps > General
geeksforgeeks||Binary Heap Operations|M|https://www.geeksforgeeks.org/problems/operations-on-binary-min-heap/1
geeksforgeeks||Height of Heap|E|https://www.geeksforgeeks.org/problems/height-of-heap5025/1
leetcode|506|Relative Ranks|E|https://leetcode.com/problems/relative-ranks
interviewbit||Profit Maximisation|E|https://www.interviewbit.com/problems/profit-maximisation
leetcode|1464|Maximum Product of Two Elements in an Array|E|https://leetcode.com/problems/maximum-product-of-two-elements-in-an-array
leetcode|2231|Largest Number After Digit Swaps by Parity|E|https://leetcode.com/problems/largest-number-after-digit-swaps-by-parity
leetcode|2335|Minimum Amount of Time to Fill Cups|E|https://leetcode.com/problems/minimum-amount-of-time-to-fill-cups
leetcode|2558|Take Gifts From the Richest Pile|E|https://leetcode.com/problems/take-gifts-from-the-richest-pile
geeksforgeeks||Minimum Cost of ropes|M|https://www.geeksforgeeks.org/problems/minimum-cost-of-ropes-1587115620/1
geeksforgeeks||Sum of elements between k1'th and k2'th smallest elements|E|https://www.geeksforgeeks.org/problems/sum-of-elements-between-k1th-and-k2th-smallest-elements3133/1
geeksforgeeks||Merge two binary Max heaps|E|https://www.geeksforgeeks.org/problems/merge-two-binary-max-heap0144/1
geeksforgeeks||Maximum distinct elements after removing K elements|M|https://www.geeksforgeeks.org/problems/maximum-distinct-elements-after-removing-k-elements5906/1
geeksforgeeks||Gadgets of Doraland|E|https://www.geeksforgeeks.org/problems/gadgets-of-doraland--141631/1
interviewbit||Merge K sorted arrays!|M|https://www.interviewbit.com/problems/merge-k-sorted-arrays
interviewbit||Magician and Chocolates|M|https://www.interviewbit.com/problems/magician-and-chocolates
geeksforgeeks||Heap Sort|M|https://www.geeksforgeeks.org/problems/heap-sort/1
geeksforgeeks||k largest elements|M|https://www.geeksforgeeks.org/problems/k-largest-elements4206/1
geeksforgeeks||Kth Largest in a Stream|M|https://www.geeksforgeeks.org/problems/kth-largest-element-in-a-stream2220/1
geeksforgeeks||Is Binary Tree Heap|M|https://www.geeksforgeeks.org/problems/is-binary-tree-heap/1
geeksforgeeks||Kth smallest element in a Matrix|M|https://www.geeksforgeeks.org/problems/kth-element-in-matrix/1
geeksforgeeks||Huffman Encoding|H|https://www.geeksforgeeks.org/problems/huffman-encoding3345/1
leetcode|786|K-th Smallest Prime Fraction|M|https://leetcode.com/problems/k-th-smallest-prime-fraction
leetcode|855|Exam Room|M|https://leetcode.com/problems/exam-room
geeksforgeeks||Rearrange characters|M|https://www.geeksforgeeks.org/problems/rearrange-characters4649/1
geeksforgeeks||BST to max heap|M|https://www.geeksforgeeks.org/problems/bst-to-max-heap/1
geeksforgeeks||Design Twitter|M|https://www.geeksforgeeks.org/problems/design-twitter/1
geeksforgeeks||Minimum increment/decrement to make array non-Increasing|M|https://www.geeksforgeeks.org/problems/minimum-incrementdecrement-to-make-array-non-increasing--170637/1
geeksforgeeks||Find median in a stream|M|https://www.geeksforgeeks.org/problems/find-median-in-a-stream-1587115620/1
geeksforgeeks||Smallest range in K lists|H|https://www.geeksforgeeks.org/problems/find-smallest-range-containing-elements-from-k-lists/1
leetcode|882|Reachable Nodes In Subdivided Graph|H|https://leetcode.com/problems/reachable-nodes-in-subdivided-graph
interviewbit||Ways to form Max Heap|M|https://www.interviewbit.com/problems/ways-to-form-max-heap
interviewbit||Maximum Sum Combinations|M|https://www.interviewbit.com/problems/maximum-sum-combinations
leetcode|1172|Dinner Plate Stacks|H|https://leetcode.com/problems/dinner-plate-stacks
leetcode|1354|Construct Target Array With Multiple Sums|H|https://leetcode.com/problems/construct-target-array-with-multiple-sums
leetcode|2577|Minimum Time to Visit a Cell In a Grid|H|https://leetcode.com/problems/minimum-time-to-visit-a-cell-in-a-grid
geeksforgeeks||K Numbers Difference Maximum Minimum K Number Minimized|E|https://www.geeksforgeeks.org/k-numbers-difference-maximum-minimum-k-number-minimized/
geeksforgeeks||K Largestor Smallest Elements In An Array|E|https://www.geeksforgeeks.org/k-largestor-smallest-elements-in-an-array/
geeksforgeeks||Next Greater Element in Circular Array|M|https://www.geeksforgeeks.org/problems/next-greater-element/1
geeksforgeeks||Kth Smallestlargest Element Unsorted Array|E|https://www.geeksforgeeks.org/kth-smallestlargest-element-unsorted-array/
geeksforgeeks||Find The Maximum Repeating Number In Ok Time|E|https://www.geeksforgeeks.org/find-the-maximum-repeating-number-in-ok-time/
geeksforgeeks||K Th Smallest Element Removing Integers Natural Numbers|E|https://www.geeksforgeeks.org/k-th-smallest-element-removing-integers-natural-numbers/
geeksforgeeks||Find K Closest Elements Given Value|E|https://www.geeksforgeeks.org/find-k-closest-elements-given-value/
geeksforgeeks||Kth Largest Element In A Stream|E|https://www.geeksforgeeks.org/kth-largest-element-in-a-stream/
geeksforgeeks||Connect N Ropes Minimum Cost|E|https://www.geeksforgeeks.org/connect-n-ropes-minimum-cost/
geeksforgeeks||Cuckoo Hashing|E|https://www.geeksforgeeks.org/cuckoo-hashing/
geeksforgeeks||Find Itinerary From A Given List Of Tickets|E|https://www.geeksforgeeks.org/find-itinerary-from-a-given-list-of-tickets/
geeksforgeeks||Find The Largest Subarray With 0 Sum|E|http://geeksforgeeks.org/find-the-largest-subarray-with-0-sum/
geeksforgeeks||Count Distinct Elements In Every Window Of Size K|E|https://www.geeksforgeeks.org/count-distinct-elements-in-every-window-of-size-k/
geeksforgeeks||Group Shifted String|M|https://www.geeksforgeeks.org/problems/group-shifted-string/1
geeksforgeeks||Sliding Window Maximum Maximum Of All Subarrays Of Size K|E|https://www.geeksforgeeks.org/sliding-window-maximum-maximum-of-all-subarrays-of-size-k/
geeksforgeeks||Find The Smallest Positive Number Missing From An Unsorted Array|E|https://www.geeksforgeeks.org/find-the-smallest-positive-number-missing-from-an-unsorted-array/
geeksforgeeks||Find Surpasser Count Of Each Element In Array|E|https://www.geeksforgeeks.org/find-surpasser-count-of-each-element-in-array/
geeksforgeeks||Tournament Tree And Binary Heap|E|https://www.geeksforgeeks.org/tournament-tree-and-binary-heap/
geeksforgeeks||Online Algorithm For Checking Palindrome In A Stream|E|https://www.geeksforgeeks.org/online-algorithm-for-checking-palindrome-in-a-stream/
geeksforgeeks||Length Largest Subarray Contiguous Elements Set 2|E|https://www.geeksforgeeks.org/length-largest-subarray-contiguous-elements-set-2/
geeksforgeeks||Palindrome Substring Queries|H|https://www.geeksforgeeks.org/problems/palindrome-substring-queries/1
geeksforgeeks||Subarrays Distinct Elements|E|https://www.geeksforgeeks.org/subarrays-distinct-elements/
geeksforgeeks||Find Recurring Sequence Fraction|E|https://www.geeksforgeeks.org/find-recurring-sequence-fraction/
geeksforgeeks||K Maximum Sum Combinations Two Arrays|E|https://www.geeksforgeeks.org/k-maximum-sum-combinations-two-arrays/
# Heaps > Lec 1 : Learning
tuf||Introduction to Priority Queues using Binary Heaps|E|https://takeuforward.org/data-structure/introduction-to-priority-queues-using-binary-heaps
tuf||Min Heap and Max Heap Implementation|M|https://takeuforward.org/plus/dsa/problems/implement-min-heap
tuf||Check if an array represents a min-heap or not|E|https://takeuforward.org/plus/dsa/problems/check-if-an-array-represents-a-min-heap-
tuf||Convert min Heap to max Heap|M|https://takeuforward.org/plus/dsa/problems/convert-min-heap-to-max-heap
# Heaps > Lec 2 : Medium Problems
tuf||Kth smallest element in an array [use priority queue]|M|https://takeuforward.org/data-structure/kth-largest-smallest-element-in-an-array/
tuf||Replace each array element by its corresponding rank|M|https://takeuforward.org/data-structure/replace-elements-by-its-rank-in-the-array/
# Heaps > Lec 3 : Hard Problems
tuf||Connect 'n' ropes with minimal cost|M|https://takeuforward.org/plus/dsa/problems/minimum-cost-to-connect-sticks
# Graphs (basics) > General
leetcode|200|Number of Islands|M|https://leetcode.com/problems/number-of-islands
leetcode|695|Max Area of Island|M|https://leetcode.com/problems/max-area-of-island
leetcode|133|Clone Graph|M|https://leetcode.com/problems/clone-graph
leetcode|286|Walls and Gates|M|https://leetcode.com/problems/walls-and-gates
leetcode|994|Rotting Oranges|M|https://leetcode.com/problems/rotting-oranges
leetcode|417|Pacific Atlantic Water Flow|M|https://leetcode.com/problems/pacific-atlantic-water-flow
leetcode|130|Surrounded Regions|M|https://leetcode.com/problems/surrounded-regions
leetcode|207|Course Schedule|M|https://leetcode.com/problems/course-schedule
leetcode|210|Course Schedule II|M|https://leetcode.com/problems/course-schedule-ii
leetcode|261|Graph Valid Tree|M|https://leetcode.com/problems/graph-valid-tree
leetcode|323|Number of Connected Components in an Undirected Graph|M|https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph
leetcode|127|Word Ladder|H|https://leetcode.com/problems/word-ladder
leetcode|684|Redundant Connection|M|https://leetcode.com/problems/redundant-connection
leetcode|332|Reconstruct Itinerary|H|https://leetcode.com/problems/reconstruct-itinerary
leetcode|1584|Min Cost to Connect All Points|M|https://leetcode.com/problems/min-cost-to-connect-all-points
leetcode|743|Network Delay Time|M|https://leetcode.com/problems/network-delay-time
leetcode|778|Swim in Rising Water|H|https://leetcode.com/problems/swim-in-rising-water
leetcode|787|Cheapest Flights Within K Stops|M|https://leetcode.com/problems/cheapest-flights-within-k-stops
leetcode|269|Alien Dictionary|H|https://leetcode.com/problems/alien-dictionary
geeksforgeeks||BFS of graph|E|https://www.geeksforgeeks.org/problems/bfs-traversal-of-graph/1
geeksforgeeks||DFS of Graph|E|https://www.geeksforgeeks.org/problems/depth-first-traversal-for-a-graph/1
geeksforgeeks||Shortest path from 1 to n|E|https://www.geeksforgeeks.org/problems/shortest-path-from-1-to-n0156/1
geeksforgeeks||Print adjacency list|E|https://www.geeksforgeeks.org/problems/print-adjacency-list-1587115620/1
geeksforgeeks||Maximum Weight Node|E|https://www.geeksforgeeks.org/problems/maximum-weight-node--170645/1
geeksforgeeks||Union-Find|E|https://www.geeksforgeeks.org/problems/union-find/1
geeksforgeeks||Eulerian Path in an Undirected Graph|M|https://www.geeksforgeeks.org/problems/eulerian-path-in-an-undirected-graph5052/1
leetcode|997|Find the Town Judge|E|https://leetcode.com/problems/find-the-town-judge
leetcode|1791|Find Center of Star Graph|E|https://leetcode.com/problems/find-center-of-star-graph
interviewbit||Path with good nodes!|E|https://www.interviewbit.com/problems/path-with-good-nodes
interviewbit||Largest Distance between nodes of a Tree|M|https://www.interviewbit.com/problems/largest-distance-between-nodes-of-a-tree
interviewbit||Two teams?|M|https://www.interviewbit.com/problems/two-teams
interviewbit||Region in BinaryMatrix|E|https://www.interviewbit.com/problems/region-in-binarymatrix
interviewbit||Level Order|E|https://www.interviewbit.com/problems/level-order
interviewbit||Black Shapes|M|https://www.interviewbit.com/problems/black-shapes
geeksforgeeks||Undirected Graph Cycle|M|https://www.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1
geeksforgeeks||Directed Graph Cycle|M|https://www.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1
geeksforgeeks||Topological Sort|M|https://www.geeksforgeeks.org/problems/topological-sort/1
geeksforgeeks||Bipartite Graph|M|https://www.geeksforgeeks.org/problems/bipartite-graph/1
geeksforgeeks||Dijkstra Algorithm|M|https://www.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1
geeksforgeeks||Minimum Spanning Tree|M|https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1
geeksforgeeks||Strongly Connected|M|https://www.geeksforgeeks.org/problems/strongly-connected-components-kosarajus-algo/1
geeksforgeeks||Bellman-Ford|M|https://www.geeksforgeeks.org/problems/distance-from-the-source-bellman-ford-algorithm/1
geeksforgeeks||Euler circuit and Path|M|https://www.geeksforgeeks.org/problems/euler-circuit-and-path/1
geeksforgeeks||Rotten Oranges|M|https://www.geeksforgeeks.org/problems/rotten-oranges2536/1
geeksforgeeks||Steps by Knight|M|https://www.geeksforgeeks.org/problems/steps-by-knight5927/1
geeksforgeeks||Flood fill Algorithm|M|https://www.geeksforgeeks.org/problems/flood-fill-algorithm1856/1
geeksforgeeks||Find the number of islands|M|https://www.geeksforgeeks.org/problems/find-the-number-of-islands/1
geeksforgeeks||Shortest Source to Destination Path|M|https://www.geeksforgeeks.org/problems/shortest-source-to-destination-path3544/1
geeksforgeeks||Unit Area of largest region of 1's|M|https://www.geeksforgeeks.org/problems/length-of-largest-region-of-1s-1587115620/1
geeksforgeeks||Negative weight cycle|M|https://www.geeksforgeeks.org/problems/negative-weight-cycle3504/1
geeksforgeeks||Circle of strings|H|https://www.geeksforgeeks.org/problems/circle-of-strings4530/1
geeksforgeeks||Number of Provinces|M|https://www.geeksforgeeks.org/problems/number-of-provinces/1
geeksforgeeks||Knight Walk|M|https://www.geeksforgeeks.org/problems/knight-walk4521/1
geeksforgeeks||Bridge edge in a graph|M|https://www.geeksforgeeks.org/problems/bridge-edge-in-graph/1
geeksforgeeks||Hamiltonian Path|M|https://www.geeksforgeeks.org/problems/hamiltonian-path2522/1
geeksforgeeks||Replace O's with X's|M|https://www.geeksforgeeks.org/problems/replace-os-with-xs0052/1
geeksforgeeks||Shortest path in Directed Acyclic Graph|M|https://www.geeksforgeeks.org/problems/shortest-path-in-undirected-graph/1
geeksforgeeks||Word Search|M|https://www.geeksforgeeks.org/problems/word-search/1
geeksforgeeks||Course Schedule II|M|https://www.geeksforgeeks.org/problems/course-schedule/1
geeksforgeeks||Maximum Bipartite Matching|M|https://www.geeksforgeeks.org/problems/maximum-bipartite-matching--170646/1
geeksforgeeks||Number of Ways to Arrive at Destination|M|https://www.geeksforgeeks.org/problems/number-of-ways-to-arrive-at-destination/1
geeksforgeeks||Water Connection Problem|H|https://www.geeksforgeeks.org/problems/water-connection-problem5822/1
geeksforgeeks||Covid Spread|M|https://www.geeksforgeeks.org/problems/covid-spread--141631/1
geeksforgeeks||Euler Circuit in an Undirected Graph|M|https://www.geeksforgeeks.org/problems/euler-circuit-in-a-directed-graph/1
geeksforgeeks||Maximum Bipartite Matching|M|https://www.geeksforgeeks.org/problems/maximum-bipartite-matching/1
interviewbit||Water Flow|M|https://www.interviewbit.com/problems/water-flow
geeksforgeeks||Possible paths between 2 vertices|M|https://www.geeksforgeeks.org/problems/possible-paths-between-2-vertices-1587115620/1
geeksforgeeks||X Total Shapes|M|https://www.geeksforgeeks.org/problems/x-total-shapes3617/1
geeksforgeeks||Prerequisite Tasks|M|https://www.geeksforgeeks.org/problems/prerequisite-tasks/1
geeksforgeeks||Find whether path exist|M|https://www.geeksforgeeks.org/problems/find-whether-path-exist5238/1
geeksforgeeks||Strongly connected component (Tarjans's Algo)|H|https://www.geeksforgeeks.org/problems/strongly-connected-component-tarjanss-algo-1587115621/1
geeksforgeeks||Alien Dictionary|H|https://www.geeksforgeeks.org/problems/alien-dictionary/1
geeksforgeeks||Minimum Cost Path|H|https://www.geeksforgeeks.org/problems/minimum-cost-path3833/1
geeksforgeeks||Articulation Point - I|H|https://www.geeksforgeeks.org/problems/articulation-point-1/1
interviewbit||Word Ladder I|H|https://www.interviewbit.com/problems/word-ladder-i
geeksforgeeks||Largest Sum Cycle|H|https://www.geeksforgeeks.org/problems/largest-sum-cycle--170645/1
geeksforgeeks||Shortest Path Using Atmost One Curved Edge|H|https://www.geeksforgeeks.org/problems/shortest-path-using-atmost-one-curved-edge--170647/1
interviewbit||Word Ladder II|H|https://www.interviewbit.com/problems/word-ladder-ii
geeksforgeeks||Assignment Problem|H|https://www.geeksforgeeks.org/problems/assignment-problem3016/1
geeksforgeeks||Articulation Point - II|H|https://www.geeksforgeeks.org/problems/articulation-point2616/1
geeksforgeeks||Find all Critical Connections in the Graph|H|https://www.geeksforgeeks.org/problems/critical-connections/1
geeksforgeeks||Find number of closed islands|H|https://www.geeksforgeeks.org/problems/find-number-of-closed-islands/1
geeksforgeeks||Depth First Search Or Dfs For A Graph|E|https://www.geeksforgeeks.org/depth-first-search-or-dfs-for-a-graph/
leetcode|733|Flood Fill|E|https://leetcode.com/problems/flood-fill
geeksforgeeks||Number Of Triangles In Directed And Undirected Graphs|E|https://www.geeksforgeeks.org/number-of-triangles-in-directed-and-undirected-graphs/
geeksforgeeks||Detect Cycle In A Graph|E|https://www.geeksforgeeks.org/detect-cycle-in-a-graph/
leetcode|1319|Number of Operations to Make Network Connected|M|https://leetcode.com/problems/number-of-operations-to-make-network-connected
geeksforgeeks||Dijkstras Shortest Path Algorithm Greedy Algo 7|E|https://www.geeksforgeeks.org/dijkstras-shortest-path-algorithm-greedy-algo-7/
hackerearth||oliver and the game 3|E|https://www.hackerearth.com/practice/algorithms/graphs/topological-sort/practice-problems/algorithm/oliver-and-the-game-3/
geeksforgeeks||Minimum time taken by each job to be completed given by a Directed Acyclic Graph|M|https://www.geeksforgeeks.org/problems/minimum-time-taken-by-each-job-to-be-completed-given-by-a-directed-acyclic-graph/1
geeksforgeeks||Find Whether It Is Possible To Finish All Tasks Or Not From Given Dependencies|E|https://www.geeksforgeeks.org/find-whether-it-is-possible-to-finish-all-tasks-or-not-from-given-dependencies/
geeksforgeeks||Prims Minimum Spanning Tree Mst Greedy Algo 5|E|https://www.geeksforgeeks.org/prims-minimum-spanning-tree-mst-greedy-algo-5/
geeksforgeeks||Graph Coloring Applications|E|https://www.geeksforgeeks.org/graph-coloring-applications/#:~:text=Graph%20coloring%20problem%20is%20to,are%20colored%20using%20same%20color.
leetcode|909|Snakes and Ladders|M|https://leetcode.com/problems/snakes-and-ladders
hackerrank||journey to the moon|E|https://www.hackerrank.com/challenges/journey-to-the-moon/problem
geeksforgeeks||Vertex Cover Problem Set 1 Introduction Approximate Algorithm 2|E|https://www.geeksforgeeks.org/vertex-cover-problem-set-1-introduction-approximate-algorithm-2/
geeksforgeeks||Find If There Is A Path Of More Than K Length From A Source|E|https://www.geeksforgeeks.org/find-if-there-is-a-path-of-more-than-k-length-from-a-source/
geeksforgeeks||Detect Negative Cycle Graph Bellman Ford|E|https://www.geeksforgeeks.org/detect-negative-cycle-graph-bellman-ford/
geeksforgeeks||Kruskals Minimum Spanning Tree Algorithm Greedy Algo 2|E|https://www.geeksforgeeks.org/kruskals-minimum-spanning-tree-algorithm-greedy-algo-2/
geeksforgeeks||Total Number Spanning Trees Graph|E|https://www.geeksforgeeks.org/total-number-spanning-trees-graph/
geeksforgeeks||Travelling Salesman Problem Set 1|E|https://www.geeksforgeeks.org/travelling-salesman-problem-set-1/
geeksforgeeks||Find Longest Path Directed Acyclic Graph|E|https://www.geeksforgeeks.org/find-longest-path-directed-acyclic-graph/
geeksforgeeks||Two Clique Problem Check Graph Can Divided Two Cliques|E|https://www.geeksforgeeks.org/two-clique-problem-check-graph-can-divided-two-cliques/
geeksforgeeks||Chinese Postman Route Inspection Set 1 Introduction|E|https://www.geeksforgeeks.org/chinese-postman-route-inspection-set-1-introduction/
geeksforgeeks||Water Jug Problem Using Bfs|E|https://www.geeksforgeeks.org/water-jug-problem-using-bfs/
# Graphs (basics) > Lec 1 : Learning
tuf||Graph and Types|E|https://takeuforward.org/graph/introduction-to-graph/
tuf||Graph Representation C++|E|https://takeuforward.org/graph/graph-representation-in-c/
hackerrank||Graph Representation Java|E|https://www.hackerrank.com/contests/vit-bhopal/challenges/adjacency-list-representation-1/problem
tuf||BFS|E|https://takeuforward.org/plus/dsa/problems/traversal-techniques
# Graphs (basics) > Lec 2 : Problems on BFS/DFS
leetcode|547|Number of Provinces|M|https://leetcode.com/problems/number-of-provinces
tuf||Connected Components Problem in Matrix|M|https://takeuforward.org/plus/dsa/problems/connected-components
tuf||Cycle Detection in unirected Graph (bfs)|M|https://takeuforward.org/plus/dsa/problems/detect-a-cycle-in-an-undirected-graph
leetcode|542|01 Matrix|M|https://leetcode.com/problems/01-matrix
leetcode|1020|Number of Enclaves|M|https://leetcode.com/problems/number-of-enclaves
leetcode|126|Word Ladder II|H|https://leetcode.com/problems/word-ladder-ii
leetcode|711|Number of Distinct Islands II|H|https://leetcode.com/problems/number-of-distinct-islands-ii
leetcode|785|Is Graph Bipartite?|M|https://leetcode.com/problems/is-graph-bipartite
# Graphs (basics) > Lec 3 : Topo Sort and Problems
tuf||Topo Sort|M|https://takeuforward.org/plus/dsa/problems/topological-sort-or-kahns-algorithm
tuf||Cycle Detection in Directed Graph (BFS)|M|https://takeuforward.org/plus/dsa/problems/detect-a-cycle-in-a-directed-graph
leetcode|802|Find Eventual Safe States|M|https://leetcode.com/problems/find-eventual-safe-states
# Graphs (basics) > Lec 4 : Shortest Path Algorithms and Problems
tuf||Shortest Path in UG with unit weights|M|https://takeuforward.org/plus/dsa/problems/shortest-path-in-undirected-graph-with-unit-weights
tuf||Shortest Path in DAG|M|https://takeuforward.org/plus/dsa/problems/shortest-path-in-dag
tuf||Djisktra's Algorithm|M|https://takeuforward.org/plus/dsa/problems/dijkstra's-algorithm
leetcode|1091|Shortest Path in Binary Matrix|M|https://leetcode.com/problems/shortest-path-in-binary-matrix
leetcode|1631|Path With Minimum Effort|M|https://leetcode.com/problems/path-with-minimum-effort
leetcode|1976|Number of Ways to Arrive at Destination|M|https://leetcode.com/problems/number-of-ways-to-arrive-at-destination
tuf||Minimum steps to reach end from start by performing multiplication and mod operations with array elements|M|https://takeuforward.org/plus/dsa/problems/minimum-multiplications-to-reach-end
tuf||Bellman Ford Algorithm|M|https://takeuforward.org/plus/dsa/problems/bellman-ford-algorithm
tuf||Floyd Warshal Algorithm|M|https://takeuforward.org/plus/dsa/problems/floyd-warshall-algorithm
leetcode|1334|Find the City With the Smallest Number of Neighbors at a Threshold Distance|M|https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance
# Graphs (basics) > Lec 5 : MinimumSpanningTree/Disjoint Set and Problems
tuf||Minimum Spanning Tree|M|https://takeuforward.org/plus/dsa/problems/find-the-mst-weight
tuf||Disjoint Set [Union by Rank]|E|https://takeuforward.org/plus/dsa/problems/disjoint-set-
leetcode|947|Most Stones Removed with Same Row or Column|M|https://leetcode.com/problems/most-stones-removed-with-same-row-or-column
leetcode|721|Accounts Merge|M|https://leetcode.com/problems/accounts-merge
leetcode|305|Number of Islands II|H|https://leetcode.com/problems/number-of-islands-ii
leetcode|827|Making A Large Island|H|https://leetcode.com/problems/making-a-large-island
# Graphs (basics) > Lec 6 : Other Algorithms
leetcode|1192|Critical Connections in a Network|H|https://leetcode.com/problems/critical-connections-in-a-network
tuf||Articulation Point|H|https://takeuforward.org/plus/dsa/problems/articulation-point-in-graph
tuf||Kosaraju's Algorithm|M|https://takeuforward.org/plus/dsa/problems/kosaraju's-algorithm
# Dynamic Programming > General
leetcode|70|Climbing Stairs|E|https://leetcode.com/problems/climbing-stairs
leetcode|746|Min Cost Climbing Stairs|E|https://leetcode.com/problems/min-cost-climbing-stairs
leetcode|198|House Robber|M|https://leetcode.com/problems/house-robber
leetcode|213|House Robber II|M|https://leetcode.com/problems/house-robber-ii
leetcode|5|Longest Palindromic Substring|M|https://leetcode.com/problems/longest-palindromic-substring
leetcode|647|Palindromic Substrings|M|https://leetcode.com/problems/palindromic-substrings
leetcode|91|Decode Ways|M|https://leetcode.com/problems/decode-ways
leetcode|322|Coin Change|M|https://leetcode.com/problems/coin-change
leetcode|152|Maximum Product Subarray|M|https://leetcode.com/problems/maximum-product-subarray
leetcode|139|Word Break|M|https://leetcode.com/problems/word-break
leetcode|300|Longest Increasing Subsequence|M|https://leetcode.com/problems/longest-increasing-subsequence
leetcode|416|Partition Equal Subset Sum|M|https://leetcode.com/problems/partition-equal-subset-sum
leetcode|62|Unique Paths|M|https://leetcode.com/problems/unique-paths
leetcode|1143|Longest Common Subsequence|M|https://leetcode.com/problems/longest-common-subsequence
leetcode|309|Best Time to Buy and Sell Stock with Cooldown|M|https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown
leetcode|518|Coin Change II|M|https://leetcode.com/problems/coin-change-ii
leetcode|494|Target Sum|M|https://leetcode.com/problems/target-sum
leetcode|97|Interleaving String|M|https://leetcode.com/problems/interleaving-string
leetcode|329|Longest Increasing Path in a Matrix|H|https://leetcode.com/problems/longest-increasing-path-in-a-matrix
leetcode|115|Distinct Subsequences|H|https://leetcode.com/problems/distinct-subsequences
leetcode|72|Edit Distance|M|https://leetcode.com/problems/edit-distance
leetcode|312|Burst Balloons|H|https://leetcode.com/problems/burst-balloons
leetcode|10|Regular Expression Matching|H|https://leetcode.com/problems/regular-expression-matching
geeksforgeeks||First n Fibonacci|E|https://www.geeksforgeeks.org/problems/print-first-n-fibonacci-numbers1002/1
geeksforgeeks||Count numbers containing 4|E|https://www.geeksforgeeks.org/problems/count-numbers-containing-43022/1
geeksforgeeks||Nth Fibonacci Number|E|https://www.geeksforgeeks.org/problems/nth-fibonacci-number1335/1
geeksforgeeks||Stock buy and sell|M|https://www.geeksforgeeks.org/problems/stock-buy-and-sell-1587115621/1
geeksforgeeks||Count number of hops|E|https://www.geeksforgeeks.org/problems/count-number-of-hops-1587115620/1
geeksforgeeks||Coin Change (Count Ways)|M|https://www.geeksforgeeks.org/problems/coin-change2448/1
geeksforgeeks||Coin Change (Minimum Coins)|M|https://www.geeksforgeeks.org/problems/number-of-coins1824/1
interviewbit||0-1 Knapsack|M|https://www.interviewbit.com/problems/0-1-knapsack
interviewbit||Tushar's Birthday Party|M|https://www.interviewbit.com/problems/tushars-birthday-party
geeksforgeeks||Matrix Chain Multiplication Dp 8|E|https://www.geeksforgeeks.org/matrix-chain-multiplication-dp-8/
geeksforgeeks||Program Nth Catalan Number|E|https://www.geeksforgeeks.org/program-nth-catalan-number/
geeksforgeeks||Kadane's Algorithm|M|https://www.geeksforgeeks.org/problems/kadanes-algorithm-1587115620/1
geeksforgeeks||Longest Common Subsequence|M|https://www.geeksforgeeks.org/problems/longest-common-subsequence-1587115620/1
geeksforgeeks||Longest Increasing Subsequence|M|https://www.geeksforgeeks.org/problems/longest-increasing-subsequence-1587115620/1
geeksforgeeks||Longest Common Substring|M|https://www.geeksforgeeks.org/problems/longest-common-substring1452/1
geeksforgeeks||Longest Repeating Subsequence|M|https://www.geeksforgeeks.org/problems/longest-repeating-subsequence2004/1
geeksforgeeks||Longest Palindromic Subsequence|M|https://www.geeksforgeeks.org/problems/longest-palindromic-subsequence-1612327878/1
geeksforgeeks||Longest Arithmetic Subsequence|M|https://www.geeksforgeeks.org/problems/longest-arithmetic-progression1019/1
geeksforgeeks||Longest Bitonic subsequence|M|https://www.geeksforgeeks.org/problems/longest-bitonic-subsequence0824/1
geeksforgeeks||Longest Common Increasing Subsequence|M|https://www.geeksforgeeks.org/problems/longest-common-increasing-subsequence1437/1
geeksforgeeks||Subset Sum Problem|M|https://www.geeksforgeeks.org/problems/subset-sum-problem-1611555638/1
geeksforgeeks||Count Palindromic Subsequences|M|https://www.geeksforgeeks.org/problems/count-palindromic-subsequences/1
geeksforgeeks||Longest Palindrome in a String|M|https://www.geeksforgeeks.org/problems/longest-palindrome-in-a-string3411/1
geeksforgeeks||Egg Dropping Puzzle|M|https://www.geeksforgeeks.org/problems/egg-dropping-puzzle-1587115620/1
geeksforgeeks||Floyd Warshall|M|https://www.geeksforgeeks.org/problems/implementing-floyd-warshall2042/1
interviewbit||Word Break|M|https://www.interviewbit.com/problems/word-break
interviewbit||Palindrome Partitioning II|M|https://www.interviewbit.com/problems/palindrome-partitioning-ii
geeksforgeeks||Shortest Common Supersequence|M|https://www.geeksforgeeks.org/problems/shortest-common-supersequence0322/1
geeksforgeeks||LCS of three strings|M|https://www.geeksforgeeks.org/problems/lcs-of-three-strings0028/1
geeksforgeeks||Box Stacking|H|https://www.geeksforgeeks.org/problems/box-stacking/1
geeksforgeeks||Count of Subarrays|M|https://www.geeksforgeeks.org/problems/count-of-subarrays5922/1
geeksforgeeks||Longest alternating subsequence|M|https://www.geeksforgeeks.org/problems/longest-alternating-subsequence5951/1
geeksforgeeks||Count Cyclic Paths|M|https://www.geeksforgeeks.org/problems/count-cyclic-paths--170647/1
geeksforgeeks||Ways to sum to N|M|https://www.geeksforgeeks.org/problems/ways-to-sum-to-n5759/1
geeksforgeeks||Maximum Sum Subsequence of length k|M|https://www.geeksforgeeks.org/problems/maximum-sum-subsequence-of-length-k3053/1
geeksforgeeks||Find length of longest subsequence|M|https://www.geeksforgeeks.org/problems/find-length-of-longest-subsequence4905/1
geeksforgeeks||Number of palindromic strings|M|https://www.geeksforgeeks.org/problems/number-of-palindromic-strings2706/1
geeksforgeeks||Palindromic Strings|M|https://www.geeksforgeeks.org/problems/palindromic-strings2555/1
geeksforgeeks||Trapping Rain Water|H|https://www.geeksforgeeks.org/problems/trapping-rain-water-1587115621/1
geeksforgeeks||Maximum Product Subarray|M|https://www.geeksforgeeks.org/problems/maximum-product-subarray3604/1
geeksforgeeks||nCr|M|https://www.geeksforgeeks.org/problems/ncr1019/1
geeksforgeeks||Maximize The Cut Segments|M|https://www.geeksforgeeks.org/problems/cutted-segments1642/1
geeksforgeeks||Edit Distance|H|https://www.geeksforgeeks.org/problems/edit-distance3702/1
geeksforgeeks||Partition Equal Subset Sum|M|https://www.geeksforgeeks.org/problems/subset-sum-problem2014/1
geeksforgeeks||Ways to Reach the n'th Stair|M|https://www.geeksforgeeks.org/problems/count-ways-to-reach-the-nth-stair-1587115620/1
geeksforgeeks||Stickler Thief|M|https://www.geeksforgeeks.org/problems/stickler-theif-1587115621/1
geeksforgeeks||Job Sequencing Problem|M|https://www.geeksforgeeks.org/problems/job-sequencing-problem-1587115620/1
geeksforgeeks||Perfect Sum Problem|M|https://www.geeksforgeeks.org/problems/perfect-sum-problem5633/1
geeksforgeeks||Max Sum Increasing Subsequence|M|https://www.geeksforgeeks.org/problems/maximum-sum-increasing-subsequence4749/1
geeksforgeeks||Sum Except First and Last|E|https://www.geeksforgeeks.org/problems/max-length-chain/1
geeksforgeeks||Maximum path sum in matrix|M|https://www.geeksforgeeks.org/problems/path-in-matrix3805/1
interviewbit||Regular Expression Match|H|https://www.interviewbit.com/problems/regular-expression-match
interviewbit||Smallest sequence with given Primes|M|https://www.interviewbit.com/problems/smallest-sequence-with-given-primes
geeksforgeeks||Wildcard Pattern Matching|M|https://www.geeksforgeeks.org/problems/wildcard-pattern-matching/1
interviewbit||Tiling With Dominoes|M|https://www.interviewbit.com/problems/tiling-with-dominoes
interviewbit||Paint House!|M|https://www.interviewbit.com/problems/paint-house
interviewbit||Intersecting Chords in a Circle|M|https://www.interviewbit.com/problems/intersecting-chords-in-a-circle
interviewbit||N digit numbers with digit sum S|M|https://www.interviewbit.com/problems/n-digit-numbers-with-digit-sum-s-
interviewbit||Kth Manhattan Distance Neighbourhood|M|https://www.interviewbit.com/problems/kth-manhattan-distance-neighbourhood
interviewbit||Best Time to Buy and Sell Stock atmost B times|M|https://www.interviewbit.com/problems/best-time-to-buy-and-sell-stock-atmost-b-times
interviewbit||Best Time to Buy and Sell Stocks III|H|https://www.interviewbit.com/problems/best-time-to-buy-and-sell-stocks-iii
interviewbit||Longest valid Parentheses|M|https://www.interviewbit.com/problems/longest-valid-parentheses
interviewbit||Rod Cutting|M|https://www.interviewbit.com/problems/rod-cutting
interviewbit||Max Rectangle in Binary Matrix|M|https://www.interviewbit.com/problems/max-rectangle-in-binary-matrix
interviewbit||Maximum Size Square Sub-matrix|M|https://www.interviewbit.com/problems/maximum-size-square-sub-matrix
interviewbit||Maximum Path in Triangle|E|https://www.interviewbit.com/problems/maximum-path-in-triangle
interviewbit||Min Sum Path in Matrix|M|https://www.interviewbit.com/problems/min-sum-path-in-matrix
interviewbit||Coin Sum Infinite|M|https://www.interviewbit.com/problems/coin-sum-infinite
interviewbit||Arrange II|M|https://www.interviewbit.com/problems/arrange-ii
geeksforgeeks||Interleaved Strings|M|https://www.geeksforgeeks.org/problems/interleaved-strings/1
geeksforgeeks||Consecutive 1's not allowed|M|https://www.geeksforgeeks.org/problems/consecutive-1s-not-allowed1912/1
geeksforgeeks||Unique BST's|M|https://www.geeksforgeeks.org/problems/unique-bsts-1587115621/1
geeksforgeeks||Minimum number of Coins|E|https://www.geeksforgeeks.org/problems/-minimum-number-of-coins4426/1
geeksforgeeks||Maximum Tip Calculator|M|https://www.geeksforgeeks.org/problems/maximum-tip-calculator2631/1
geeksforgeeks||Snake and Ladder Problem|M|https://www.geeksforgeeks.org/problems/snake-and-ladder-problem4816/1
geeksforgeeks||Special Keyboard|M|https://www.geeksforgeeks.org/problems/special-keyboard3018/1
geeksforgeeks||Minimum cost to fill given weight in a bag|M|https://www.geeksforgeeks.org/problems/minimum-cost-to-fill-given-weight-in-a-bag1956/1
geeksforgeeks||Count ways to N'th Stair(Order does not matter)|M|https://www.geeksforgeeks.org/problems/count-ways-to-nth-stairorder-does-not-matter5639/1
geeksforgeeks||Distinct occurrences|H|https://www.geeksforgeeks.org/problems/distinct-occurrences/1
geeksforgeeks||Count subsequences of type a^i, b^j, c^k|M|https://www.geeksforgeeks.org/problems/count-subsequences-of-type-ai-bj-ck4425/1
geeksforgeeks||Special Matrix|M|https://www.geeksforgeeks.org/problems/special-matrix4201/1
geeksforgeeks||Number of ways|M|https://www.geeksforgeeks.org/problems/number-of-ways2552/1
geeksforgeeks||Paint N Houses|M|https://www.geeksforgeeks.org/problems/distinct-coloring--170645/1
geeksforgeeks||Shortest XY distance in Grid|M|https://www.geeksforgeeks.org/problems/shortest-xy-distance-in-grid--170647/1
geeksforgeeks||Water Overflow|M|https://www.geeksforgeeks.org/problems/champagne-overflow2636/1
geeksforgeeks||Count possible ways to construct buildings|M|https://www.geeksforgeeks.org/problems/count-possible-ways-to-construct-buildings5007/1
geeksforgeeks||Number of paths in a matrix with k coins|M|https://www.geeksforgeeks.org/problems/number-of-paths-in-a-matrix-with-k-coins2728/1
geeksforgeeks||Stock Buy and Sell – Max 2 Transactions Allowed|H|https://www.geeksforgeeks.org/problems/buy-and-sell-a-share-at-most-twice/1
geeksforgeeks||Minimum steps to destination|M|https://www.geeksforgeeks.org/problems/minimum-number-of-steps-to-reach-a-given-number5234/1
geeksforgeeks||Player with max score|M|https://www.geeksforgeeks.org/problems/player-with-max-score/1
geeksforgeeks||Cutting Binary String|M|https://www.geeksforgeeks.org/problems/cutting-binary-string1342/1
geeksforgeeks||Two water Jug problem|M|https://www.geeksforgeeks.org/problems/two-water-jug-problem3402/1
geeksforgeeks||Min cut Square|H|https://www.geeksforgeeks.org/problems/min-cut-square3303/1
geeksforgeeks||Maximum sum of elements not part of LIS|M|https://www.geeksforgeeks.org/problems/maximum-sum-of-elements-not-part-of-lis/1
geeksforgeeks||Count of AP Subsequences|M|https://www.geeksforgeeks.org/problems/count-of-ap-subsequences0016/1
leetcode|118|Pascal's Triangle|E|https://leetcode.com/problems/pascals-triangle
leetcode|119|Pascal's Triangle II|E|https://leetcode.com/problems/pascals-triangle-ii
leetcode|188|Best Time to Buy and Sell Stock IV|H|https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv
leetcode|1049|Last Stone Weight II|M|https://leetcode.com/problems/last-stone-weight-ii
leetcode|486|Predict the Winner|M|https://leetcode.com/problems/predict-the-winner
geeksforgeeks||Palindromic Partitioning|H|https://www.geeksforgeeks.org/problems/palindromic-patitioning4845/1
geeksforgeeks||Minimum sum partition|H|https://www.geeksforgeeks.org/problems/minimum-sum-partition3317/1
geeksforgeeks||Smallest window containing all characters|H|https://www.geeksforgeeks.org/problems/smallest-window-in-a-string-containing-all-the-characters-of-another-string-1587115621/1
geeksforgeeks||The Painter's Partition Problem-II|H|https://www.geeksforgeeks.org/problems/the-painters-partition-problem1535/1
geeksforgeeks||Word Wrap|H|https://www.geeksforgeeks.org/problems/word-wrap1646/1
geeksforgeeks||Partition array to k subsets|H|https://www.geeksforgeeks.org/problems/partition-array-to-k-subsets/1
geeksforgeeks||Word Break - 2|H|https://www.geeksforgeeks.org/problems/word-break-part-23249/1
geeksforgeeks||Stock Buy and Sell – Max K Transactions Allowed|H|https://www.geeksforgeeks.org/problems/maximum-profit4657/1
geeksforgeeks||Maximum Number of coins|H|https://www.geeksforgeeks.org/problems/maximum-number-of-coins--170647/1
geeksforgeeks||Minimum Points To Reach Destination|H|https://www.geeksforgeeks.org/problems/minimum-points-to-reach-destination0540/1
geeksforgeeks||Count occurrences of a given word in a 2-d array|H|https://www.geeksforgeeks.org/problems/count-occurences-of-a-given-word-in-a-2-d-array/1
geeksforgeeks||Print all LCS sequences|H|https://www.geeksforgeeks.org/problems/print-all-lcs-sequences3413/1
geeksforgeeks||All Palindromic Partitions|M|https://www.geeksforgeeks.org/problems/find-all-possible-palindromic-partitions-of-a-string/1
geeksforgeeks||Strictly Increasing Array|H|https://www.geeksforgeeks.org/problems/convert-to-strictly-increasing-array3351/1
geeksforgeeks||Brackets in Matrix Chain Multiplication|H|https://www.geeksforgeeks.org/problems/brackets-in-matrix-chain-multiplication1024/1
geeksforgeeks||Longest Zig-Zag Sub Sequence|H|https://www.geeksforgeeks.org/problems/longest-zig-zag-sub-sequence2656/1
geeksforgeeks||Longest Increasing Path in a Matrix|H|https://www.geeksforgeeks.org/problems/longest-increasing-path-in-a-matrix/1
leetcode|354|Russian Doll Envelopes|H|https://leetcode.com/problems/russian-doll-envelopes
leetcode|1269|Number of Ways to Stay in the Same Place After Some Steps|H|https://leetcode.com/problems/number-of-ways-to-stay-in-the-same-place-after-some-steps
leetcode|1373|Maximum Sum BST in Binary Tree|H|https://leetcode.com/problems/maximum-sum-bst-in-binary-tree
geeksforgeeks||Knapsack with Duplicate Items|M|https://www.geeksforgeeks.org/problems/knapsack-with-duplicate-items4201/1
geeksforgeeks||BBT counter|E|https://www.geeksforgeeks.org/problems/bbt-counter4914/1
geeksforgeeks||Reach a given score|E|https://www.geeksforgeeks.org/problems/reach-a-given-score-1587115621/1
geeksforgeeks||Maximum difference of zeros and ones in binary string|M|https://www.geeksforgeeks.org/problems/maximum-difference-of-zeros-and-ones-in-binary-string4111/1
geeksforgeeks||Permutation Coefficient|E|https://www.geeksforgeeks.org/permutation-coefficient/
geeksforgeeks||Pairs with certain difference|E|https://www.geeksforgeeks.org/problems/pairs-with-specific-difference1533/1
geeksforgeeks||Longest subsequence-1|M|https://www.geeksforgeeks.org/problems/longest-subsequence-such-that-difference-between-adjacents-is-one4724/1
leetcode|377|Combination Sum IV|M|https://leetcode.com/problems/combination-sum-iv
geeksforgeeks||0 - 1 Knapsack Problem|M|https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1
geeksforgeeks||Gold Mine Problem|E|https://www.geeksforgeeks.org/gold-mine-problem/
geeksforgeeks||Assembly Line Scheduling Dp 34|E|https://www.geeksforgeeks.org/assembly-line-scheduling-dp-34/
geeksforgeeks||Count Subsequences Product Less K|E|https://www.geeksforgeeks.org/count-subsequences-product-less-k/
geeksforgeeks||Maximum Subsequence Sum Such That No Three Are Consecutive|E|https://www.geeksforgeeks.org/maximum-subsequence-sum-such-that-no-three-are-consecutive/
geeksforgeeks||Largest square formed in a matrix|M|https://www.geeksforgeeks.org/problems/largest-square-formed-in-a-matrix0806/1
geeksforgeeks||Minimum Removals Array Make Max Min K|E|http://geeksforgeeks.org/minimum-removals-array-make-max-min-k/
geeksforgeeks||Longest Palindromic Subsequence Dp 12|E|https://www.geeksforgeeks.org/longest-palindromic-subsequence-dp-12/
geeksforgeeks||Weighted Job Scheduling|M|https://www.geeksforgeeks.org/problems/weighted-job-scheduling/1
geeksforgeeks||Coin Game Winner Every Player Three Choices|E|https://www.geeksforgeeks.org/coin-game-winner-every-player-three-choices/
geeksforgeeks||Count Derangements Permutation Such That No Element Appears In Its Original Position|E|https://www.geeksforgeeks.org/count-derangements-permutation-such-that-no-element-appears-in-its-original-position/
geeksforgeeks||Optimal Strategy For A Game|M|https://www.geeksforgeeks.org/problems/optimal-strategy-for-a-game-1587115620/1
geeksforgeeks||Mobile numeric keypad|M|https://www.geeksforgeeks.org/problems/mobile-numeric-keypad5456/1
leetcode|646|Maximum Length of Pair Chain|M|https://leetcode.com/problems/maximum-length-of-pair-chain
geeksforgeeks||Maximum Profit By Buying And Selling A Share At Most Twice|E|https://www.geeksforgeeks.org/maximum-profit-by-buying-and-selling-a-share-at-most-twice/
geeksforgeeks||Optimal Binary Search Tree Dp 24|E|https://www.geeksforgeeks.org/optimal-binary-search-tree-dp-24/
geeksforgeeks||Largest Rectangular Sub Matrix Whose Sum 0|E|https://www.geeksforgeeks.org/largest-rectangular-sub-matrix-whose-sum-0/
geeksforgeeks||Largest Area Rectangular Sub Matrix Equal Number 1s 0s|E|https://www.geeksforgeeks.org/largest-area-rectangular-sub-matrix-equal-number-1s-0s/
# Dynamic Programming > Lec 1 : Introduction to DP
tuf||Dynamic Programming Introduction|M|https://takeuforward.org/plus/dsa/problems/introduction-to-dp
# Dynamic Programming > Lec 2 : 1D DP
tuf||Frog Jump(DP-3)|M|https://takeuforward.org/plus/dsa/problems/frog-jump
tuf||Frog Jump with k distances(DP-4)|M|https://takeuforward.org/plus/dsa/problems/frog-jump-with-k-distances
# Dynamic Programming > Lec 3 : 2D/3D DP and DP on Grids
tuf||Ninja's Training (DP 7)|M|https://takeuforward.org/plus/dsa/problems/ninja's-training
leetcode|63|Unique Paths II|M|https://leetcode.com/problems/unique-paths-ii
leetcode|64|Minimum Path Sum|M|https://leetcode.com/problems/minimum-path-sum
leetcode|120|Triangle|M|https://leetcode.com/problems/triangle
leetcode|931|Minimum Falling Path Sum|M|https://leetcode.com/problems/minimum-falling-path-sum
tuf||3-d DP : Ninja and his friends (DP-13)|H|https://takeuforward.org/plus/dsa/problems/ninja-and-his-friends
# Dynamic Programming > Lec 4 : DP on Subsequences
leetcode|2035|Partition Array Into Two Arrays to Minimize Sum Difference|H|https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference
tuf||Count Partitions with Given Difference (DP - 18)|M|https://takeuforward.org/plus/dsa/problems/count-partitions-with-given-difference
tuf||Unbounded Knapsack (DP - 23)|M|https://takeuforward.org/plus/dsa/problems/unbounded-knapsack
# Dynamic Programming > Lec 5 : DP on Strings
tuf||Print Longest Common Subsequence (DP - 26)|H|https://takeuforward.org/plus/dsa/problems/longest-common-subsequence
tuf||Longest Common Substring (DP - 27)|M|https://takeuforward.org/plus/dsa/problems/longest-common-substring
leetcode|516|Longest Palindromic Subsequence|M|https://leetcode.com/problems/longest-palindromic-subsequence
leetcode|1312|Minimum Insertion Steps to Make a String Palindrome|H|https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome
leetcode|583|Delete Operation for Two Strings|M|https://leetcode.com/problems/delete-operation-for-two-strings
leetcode|1092|Shortest Common Supersequence|H|https://leetcode.com/problems/shortest-common-supersequence
leetcode|44|Wildcard Matching|H|https://leetcode.com/problems/wildcard-matching
# Dynamic Programming > Lec 6 : DP on Stocks
leetcode|122|Best Time to Buy and Sell Stock II|M|https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii
leetcode|123|Best Time to Buy and Sell Stock III|H|https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii
leetcode|714|Best Time to Buy and Sell Stock with Transaction Fee|M|https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee
# Dynamic Programming > Lec 7 : DP on LIS
tuf||Printing Longest Increasing Subsequence (DP-42)|M|https://takeuforward.org/plus/dsa/problems/print-longest-increasing-subsequence
tuf||Longest Increasing Subsequence (DP-43)|M|https://takeuforward.org/plus/dsa/problems/longest-increasing-subsequence
leetcode|368|Largest Divisible Subset|M|https://leetcode.com/problems/largest-divisible-subset
leetcode|1048|Longest String Chain|M|https://leetcode.com/problems/longest-string-chain
tuf||Longest Bitonic Subsequence (DP-46)|M|https://takeuforward.org/plus/dsa/problems/longest-bitonic-subsequence
leetcode|673|Number of Longest Increasing Subsequence|M|https://leetcode.com/problems/number-of-longest-increasing-subsequence
# Dynamic Programming > Lec 8 : MCM DP Partition DP
tuf||Matrix Chain Multiplication (DP-48)|H|https://takeuforward.org/plus/dsa/problems/matrix-chain-multiplication
leetcode|1547|Minimum Cost to Cut a Stick|H|https://leetcode.com/problems/minimum-cost-to-cut-a-stick
leetcode|1106|Parsing A Boolean Expression|H|https://leetcode.com/problems/parsing-a-boolean-expression
leetcode|132|Palindrome Partitioning II|H|https://leetcode.com/problems/palindrome-partitioning-ii
leetcode|1043|Partition Array for Maximum Sum|M|https://leetcode.com/problems/partition-array-for-maximum-sum
# Dynamic Programming > Lec 9 : DP on Squares
leetcode|1277|Count Square Submatrices with All Ones|M|https://leetcode.com/problems/count-square-submatrices-with-all-ones
# Backtracking > General
leetcode|78|Subsets|M|https://leetcode.com/problems/subsets
leetcode|39|Combination Sum|M|https://leetcode.com/problems/combination-sum
leetcode|46|Permutations|M|https://leetcode.com/problems/permutations
leetcode|90|Subsets II|M|https://leetcode.com/problems/subsets-ii
leetcode|40|Combination Sum II|M|https://leetcode.com/problems/combination-sum-ii
leetcode|79|Word Search|M|https://leetcode.com/problems/word-search
leetcode|131|Palindrome Partitioning|M|https://leetcode.com/problems/palindrome-partitioning
leetcode|17|Letter Combinations of a Phone Number|M|https://leetcode.com/problems/letter-combinations-of-a-phone-number
leetcode|51|N-Queens|H|https://leetcode.com/problems/n-queens
geeksforgeeks||Find all possible paths from top to bottom|E|https://www.geeksforgeeks.org/problems/find-all-possible-paths-from-top-to-bottom/1
interviewbit||Combinations|M|https://www.interviewbit.com/problems/combinations
leetcode|257|Binary Tree Paths|E|https://leetcode.com/problems/binary-tree-paths
interviewbit||Gray Code|M|https://www.interviewbit.com/problems/gray-code
interviewbit||Letter Phone|M|https://www.interviewbit.com/problems/letter-phone
interviewbit||Generate all Parentheses II|M|https://www.interviewbit.com/problems/generate-all-parentheses-ii
geeksforgeeks||Permutation with Spaces|M|https://www.geeksforgeeks.org/problems/permutation-with-spaces3627/1
leetcode|401|Binary Watch|E|https://leetcode.com/problems/binary-watch
geeksforgeeks||Generate IP Addresses|M|https://www.geeksforgeeks.org/problems/generate-ip-addresses/1
interviewbit||Sudoku|H|https://www.interviewbit.com/problems/sudoku
interviewbit||Permutations|M|https://www.interviewbit.com/problems/permutations
interviewbit||Maximal String|M|https://www.interviewbit.com/problems/maximal-string
interviewbit||Kth Permutation Sequence|M|https://www.interviewbit.com/problems/kth-permutation-sequence
interviewbit||Palindrome Partitioning|M|https://www.interviewbit.com/problems/palindrome-partitioning
geeksforgeeks||Permutations of a String|M|https://www.geeksforgeeks.org/problems/permutations-of-a-given-string2041/1
geeksforgeeks||M-Coloring Problem|M|https://www.geeksforgeeks.org/problems/m-coloring-problem-1587115620/1
geeksforgeeks||Target Sum Combinations|M|https://www.geeksforgeeks.org/problems/combination-sum-1587115620/1
geeksforgeeks||Rat in a Maze|M|https://www.geeksforgeeks.org/problems/rat-in-a-maze-problem/1
geeksforgeeks||Largest number in K swaps|M|https://www.geeksforgeeks.org/problems/largest-number-in-k-swaps-1587115620/1
geeksforgeeks||Unique Subsets|M|https://www.geeksforgeeks.org/problems/subsets-1587115621/1
geeksforgeeks||Generate Parentheses|M|https://www.geeksforgeeks.org/problems/generate-all-possible-parentheses/1
geeksforgeeks||Rat Maze With Multiple Jumps|M|https://www.geeksforgeeks.org/problems/rat-maze-with-multiple-jumps3852/1
geeksforgeeks||Coins and Game|M|https://www.geeksforgeeks.org/problems/coins-and-game4529/1
interviewbit||NQueens|H|https://www.interviewbit.com/problems/nqueens
leetcode|679|24 Game|H|https://leetcode.com/problems/24-game
leetcode|2151|Maximum Good People Based on Statements|H|https://leetcode.com/problems/maximum-good-people-based-on-statements
geeksforgeeks||Expression Add Operators|H|https://www.geeksforgeeks.org/problems/expression-add-operators/1
geeksforgeeks||Backttracking Set 2 Rat In A Maze|E|https://www.geeksforgeeks.org/backttracking-set-2-rat-in-a-maze/
geeksforgeeks||Combinational Sum|E|https://www.geeksforgeeks.org/combinational-sum/
hackerrank||crossword puzzle|E|https://www.hackerrank.com/challenges/crossword-puzzle/problem
geeksforgeeks||Longest Possible Route in a Matrix with Hurdles|M|https://www.geeksforgeeks.org/problems/longest-possible-route-in-a-matrix-with-hurdles/1
geeksforgeeks||Printing Solutions N Queen Problem|E|https://www.geeksforgeeks.org/printing-solutions-n-queen-problem/
geeksforgeeks||Solve the Sudoku|H|https://www.geeksforgeeks.org/problems/solve-the-sudoku-1587115621/1
geeksforgeeks||Backtracking Set 1 The Knights Tour Problem|E|https://www.geeksforgeeks.org/backtracking-set-1-the-knights-tour-problem/
geeksforgeeks||Backtracking Set 7 Suduku|E|https://www.geeksforgeeks.org/backtracking-set-7-suduku/
geeksforgeeks||Remove Invalid Parentheses|H|https://www.geeksforgeeks.org/problems/remove-invalid-parentheses/1
geeksforgeeks||Word Break Problem Using Backtracking|E|https://www.geeksforgeeks.org/word-break-problem-using-backtracking/
geeksforgeeks||Print Palindromic Partitions String|E|https://www.geeksforgeeks.org/print-palindromic-partitions-string/
geeksforgeeks||Find Shortest Safe Route In A Path With Landmines|E|https://www.geeksforgeeks.org/find-shortest-safe-route-in-a-path-with-landmines/
geeksforgeeks||Partition Set K Subsets Equal Sum|E|https://www.geeksforgeeks.org/partition-set-k-subsets-equal-sum/
geeksforgeeks||Backtracking Set 7 Hamiltonian Cycle|E|https://www.geeksforgeeks.org/backtracking-set-7-hamiltonian-cycle/
geeksforgeeks||Tug Of War|E|https://www.geeksforgeeks.org/tug-of-war/
geeksforgeeks||Find Maximum Number Possible By Doing At Most K Swaps|E|https://www.geeksforgeeks.org/find-maximum-number-possible-by-doing-at-most-k-swaps/
geeksforgeeks||Backtracking Set 8 Solving Cryptarithmetic Puzzles|E|https://www.geeksforgeeks.org/backtracking-set-8-solving-cryptarithmetic-puzzles/
geeksforgeeks||Find Paths From Corner Cell To Middle Cell In Maze|E|https://www.geeksforgeeks.org/find-paths-from-corner-cell-to-middle-cell-in-maze/
hackerrank||arithmetic expressions|E|https://www.hackerrank.com/challenges/arithmetic-expressions/problem
# Greedy > General
leetcode|53|Maximum Subarray|M|https://leetcode.com/problems/maximum-subarray
leetcode|55|Jump Game|M|https://leetcode.com/problems/jump-game
leetcode|45|Jump Game II|M|https://leetcode.com/problems/jump-game-ii
leetcode|846|Hand of Straights|M|https://leetcode.com/problems/hand-of-straights
leetcode|134|Gas Station|M|https://leetcode.com/problems/gas-station
leetcode|1899|Merge Triplets to Form Target Triplet|M|https://leetcode.com/problems/merge-triplets-to-form-target-triplet
leetcode|763|Partition Labels|M|https://leetcode.com/problems/partition-labels
leetcode|678|Valid Parenthesis String|M|https://leetcode.com/problems/valid-parenthesis-string
interviewbit||Bulbs|E|https://www.interviewbit.com/problems/interview-questions
geeksforgeeks||Ishaan Loves Chocolates|E|https://www.geeksforgeeks.org/problems/ishaan-loves-chocolates2156/1
interviewbit||Assign Mice to Holes|E|https://www.interviewbit.com/problems/assign-mice-to-holes
interviewbit||Majority Element|E|https://www.interviewbit.com/problems/majority-element
interviewbit||Highest Product|E|https://www.interviewbit.com/problems/highest-product
geeksforgeeks||Swap and Maximize|E|https://www.geeksforgeeks.org/problems/swap-and-maximize5859/1
geeksforgeeks||Good or Bad string|E|https://www.geeksforgeeks.org/problems/good-or-bad-string1417/1
geeksforgeeks||N meetings in one room|E|https://www.geeksforgeeks.org/problems/n-meetings-in-one-room-1587115620/1
leetcode|409|Longest Palindrome|E|https://leetcode.com/problems/longest-palindrome
leetcode|455|Assign Cookies|E|https://leetcode.com/problems/assign-cookies
leetcode|605|Can Place Flowers|E|https://leetcode.com/problems/can-place-flowers
leetcode|680|Valid Palindrome II|E|https://leetcode.com/problems/valid-palindrome-ii
leetcode|1217|Minimum Cost to Move Chips to The Same Position|E|https://leetcode.com/problems/minimum-cost-to-move-chips-to-the-same-position
geeksforgeeks||Raju and coins|E|https://www.geeksforgeeks.org/problems/raju-and-coins1932/1
geeksforgeeks||Huffman Decoding|H|https://www.geeksforgeeks.org/problems/huffman-decoding/1
geeksforgeeks||Huffman Decoding-1|E|https://www.geeksforgeeks.org/problems/huffman-decoding-1/1
geeksforgeeks||Largest number with given sum|E|https://www.geeksforgeeks.org/problems/largest-number-with-given-sum-1587115620/1
interviewbit||Disjoint Intervals|M|https://www.interviewbit.com/problems/disjoint-intervals
interviewbit||Meeting rooms|M|https://www.interviewbit.com/problems/meeting-rooms
geeksforgeeks||Minimum Jumps|M|https://www.geeksforgeeks.org/problems/minimum-number-of-jumps-1587115620/1
geeksforgeeks||Majority Element|M|https://www.geeksforgeeks.org/problems/majority-element-1587115620/1
geeksforgeeks||Minimize the Heights I|M|https://www.geeksforgeeks.org/problems/minimize-the-heights-i/1
geeksforgeeks||Minimize the Heights II|M|https://www.geeksforgeeks.org/problems/minimize-the-heights3351/1
geeksforgeeks||Minimum Platforms|M|https://www.geeksforgeeks.org/problems/minimum-platforms-1587115620/1
geeksforgeeks||Fractional Knapsack|M|https://www.geeksforgeeks.org/problems/fractional-knapsack-1587115620/1
geeksforgeeks||Page Faults in LRU|E|https://www.geeksforgeeks.org/problems/page-faults-in-lru5603/1
geeksforgeeks||Valid Compressed String|M|https://www.geeksforgeeks.org/problems/valid-compressed-string--170647/1
geeksforgeeks||String rp or pr|M|https://www.geeksforgeeks.org/problems/string-rp-or-pr--170647/1
geeksforgeeks||Coin Piles|M|https://www.geeksforgeeks.org/problems/coin-piles5152/1
geeksforgeeks||Police and Thieves|M|https://www.geeksforgeeks.org/problems/police-and-thieves--141631/1
geeksforgeeks||Maximum number of events that can be attended|M|https://www.geeksforgeeks.org/problems/maximum-number-of-events-that-can-be-attended--170636/1
geeksforgeeks||Closest Similar Elements|M|https://www.geeksforgeeks.org/problems/water-the-plants--141631/1
geeksforgeeks||Binary Searchable elements|M|https://www.geeksforgeeks.org/problems/binary-searchable-elements/1
leetcode|1144|Decrease Elements To Make Array Zigzag|M|https://leetcode.com/problems/decrease-elements-to-make-array-zigzag
interviewbit||Largest Permutation|E|https://www.interviewbit.com/problems/largest-permutation
interviewbit||Distribute Candy|M|https://www.interviewbit.com/problems/distribute-candy
interviewbit||Seats|M|https://www.interviewbit.com/problems/seats
interviewbit||Gas Station|M|https://www.interviewbit.com/problems/gas-station
geeksforgeeks||Candy|H|https://www.geeksforgeeks.org/problems/candy/1
leetcode|330|Patching Array|H|https://leetcode.com/problems/patching-array
leetcode|420|Strong Password Checker|H|https://leetcode.com/problems/strong-password-checker
leetcode|502|IPO|H|https://leetcode.com/problems/ipo
leetcode|517|Super Washing Machines|H|https://leetcode.com/problems/super-washing-machines
leetcode|630|Course Schedule III|H|https://leetcode.com/problems/course-schedule-iii
geeksforgeeks||Activity Selection Problem Greedy Algo 1|E|https://www.geeksforgeeks.org/activity-selection-problem-greedy-algo-1/
geeksforgeeks||Greedy Algorithm To Find Minimum Number Of Coins|E|https://www.geeksforgeeks.org/greedy-algorithm-to-find-minimum-number-of-coins/
geeksforgeeks||Minimum Sum Two Numbers Formed Digits Array 2|E|https://www.geeksforgeeks.org/minimum-sum-two-numbers-formed-digits-array-2/
geeksforgeeks||Minimum Sum Absolute Difference Pairs Two Arrays|E|https://www.geeksforgeeks.org/minimum-sum-absolute-difference-pairs-two-arrays/
geeksforgeeks||Find Maximum Height Pyramid From The Given Array Of Objects|E|https://www.geeksforgeeks.org/find-maximum-height-pyramid-from-the-given-array-of-objects/
geeksforgeeks||Minimum Cost For Acquiring All Coins With K Extra Coins Allowed With Every Coin|E|https://www.geeksforgeeks.org/minimum-cost-for-acquiring-all-coins-with-k-extra-coins-allowed-with-every-coin/
geeksforgeeks||Find Maximum Sum Possible Equal Sum Three Stacks|E|https://www.geeksforgeeks.org/find-maximum-sum-possible-equal-sum-three-stacks/
geeksforgeeks||Job Sequencing Problem|E|https://www.geeksforgeeks.org/job-sequencing-problem/
geeksforgeeks||Greedy Algorithm Egyptian Fraction|E|https://www.geeksforgeeks.org/greedy-algorithm-egyptian-fraction/
geeksforgeeks||Fractional Knapsack Problem|E|https://www.geeksforgeeks.org/fractional-knapsack-problem/
geeksforgeeks||Maximum Length Chain Of Pairs Dp 20|E|https://www.geeksforgeeks.org/maximum-length-chain-of-pairs-dp-20/
geeksforgeeks||Find Smallest Number With Given Number Of Digits And Digit Sum|E|https://www.geeksforgeeks.org/find-smallest-number-with-given-number-of-digits-and-digit-sum/
geeksforgeeks||Maximize Sum Consecutive Differences Circular Array|E|https://www.geeksforgeeks.org/maximize-sum-consecutive-differences-circular-array/
geeksforgeeks||Paper Cut Minimum Number Squares|E|https://www.geeksforgeeks.org/paper-cut-minimum-number-squares/
geeksforgeeks||Lexicographically Smallest Array K Consecutive Swaps|E|http://geeksforgeeks.org/lexicographically-smallest-array-k-consecutive-swaps/
spoj||CHOCOLA|E|https://www.spoj.com/problems/CHOCOLA/
geeksforgeeks||Find Minimum Time To Finish All Jobs With Given Constraints|E|https://www.geeksforgeeks.org/find-minimum-time-to-finish-all-jobs-with-given-constraints/
geeksforgeeks||Job Sequencing Using Disjoint Set Union|E|https://www.geeksforgeeks.org/job-sequencing-using-disjoint-set-union/
geeksforgeeks||Rearrange Characters String No Two Adjacent|E|https://www.geeksforgeeks.org/rearrange-characters-string-no-two-adjacent/
geeksforgeeks||Minimum Edges Reverse Make Path Source Destination|E|https://www.geeksforgeeks.org/minimum-edges-reverse-make-path-source-destination/
geeksforgeeks||Minimize Cash Flow Among Given Set Friends Borrowed Money|E|https://www.geeksforgeeks.org/minimize-cash-flow-among-given-set-friends-borrowed-money/
geeksforgeeks||Minimum Cost Cut Board Squares|E|https://www.geeksforgeeks.org/minimum-cost-cut-board-squares/
# Greedy > Lec 1 : Easy Problems
tuf||Fractional Knapsack Problem|M|https://takeuforward.org/plus/dsa/problems/fractional-knapsack
tuf||Greedy algorithm to find minimum number of coins|E|https://takeuforward.org/plus/dsa/problems/minimum-coins
leetcode|860|Lemonade Change|E|https://leetcode.com/problems/lemonade-change
# Greedy > Lec 2 : Medium/Hard
tuf||N meetings in one room|E|https://takeuforward.org/plus/dsa/problems/n-meetings-in-one-room
tuf||Minimum number of platforms required for a railway|M|https://takeuforward.org/plus/dsa/problems/minimum-number-of-platforms-required-for-a-railway
tuf||Job sequencing Problem|M|https://takeuforward.org/plus/dsa/problems/job-sequencing-problem
leetcode|135|Candy|H|https://leetcode.com/problems/candy
tuf||Program for Shortest Job First (or SJF) CPU Scheduling|M|https://takeuforward.org/plus/dsa/problems/shortest-job-first
tuf||Program for Least Recently Used (LRU) Page Replacement Algorithm|E|https://takeuforward.org/plus/dsa/problems/lru-cache
# Trie & Bits > General
leetcode|208|Implement Trie (Prefix Tree)|M|https://leetcode.com/problems/implement-trie-prefix-tree
leetcode|211|Design Add and Search Words Data Structure|M|https://leetcode.com/problems/design-add-and-search-words-data-structure
leetcode|212|Word Search II|H|https://leetcode.com/problems/word-search-ii
leetcode|136|Single Number|E|https://leetcode.com/problems/single-number
leetcode|191|Number of 1 Bits|E|https://leetcode.com/problems/number-of-1-bits
leetcode|338|Counting Bits|E|https://leetcode.com/problems/counting-bits
leetcode|190|Reverse Bits|E|https://leetcode.com/problems/reverse-bits
leetcode|268|Missing Number|E|https://leetcode.com/problems/missing-number
leetcode|371|Sum of Two Integers|M|https://leetcode.com/problems/sum-of-two-integers
leetcode|7|Reverse Integer|M|https://leetcode.com/problems/reverse-integer
geeksforgeeks||Unique rows in boolean matrix|E|https://www.geeksforgeeks.org/problems/unique-rows-in-boolean-matrix/1
geeksforgeeks||Implement Trie|M|https://www.geeksforgeeks.org/problems/trie-insert-and-search0651/1
geeksforgeeks||Word Boggle|M|https://www.geeksforgeeks.org/problems/word-boggle4143/1
geeksforgeeks||Most frequent word in an array of strings|M|https://www.geeksforgeeks.org/problems/most-frequent-word-in-an-array-of-strings3528/1
geeksforgeeks||Maximum XOR subarray|H|https://www.geeksforgeeks.org/problems/maximum-xor-subarray--141631/1
geeksforgeeks||CamelCase Pattern Matching|M|https://www.geeksforgeeks.org/problems/camelcase-pattern-matching2259/1
geeksforgeeks||Trie (Delete)|M|https://www.geeksforgeeks.org/problems/trie-delete/1
geeksforgeeks||Open the gates|M|https://www.geeksforgeeks.org/problems/word-boggle-ii--141631/1
geeksforgeeks||Prefix match with other strings|M|https://www.geeksforgeeks.org/problems/prefix-match-with-other-strings/1
geeksforgeeks||Phone directory|H|https://www.geeksforgeeks.org/problems/phone-directory4628/1
geeksforgeeks||Palindrome Pairs|H|https://www.geeksforgeeks.org/problems/palindrome-pairs/1
geeksforgeeks||Shortest Unique prefix for every word|H|https://www.geeksforgeeks.org/problems/shortest-unique-prefix-for-every-word/1
geeksforgeeks||Word Break (Trie)|H|https://www.geeksforgeeks.org/problems/word-break-trie--141631/1
geeksforgeeks||Find duplicate rows in a binary matrix|M|https://www.geeksforgeeks.org/problems/find-duplicate-rows-in-a-binary-matrix/1
geeksforgeeks||Trie Insert And Search|E|https://www.geeksforgeeks.org/trie-insert-and-search/
geeksforgeeks||Word Break Problem Trie Solution|E|https://www.geeksforgeeks.org/word-break-problem-trie-solution/
geeksforgeeks||Find All Shortest Unique Prefixes To Represent Each Word In A Given List|E|https://www.geeksforgeeks.org/find-all-shortest-unique-prefixes-to-represent-each-word-in-a-given-list/
geeksforgeeks||Number of 1 Bits|E|https://www.geeksforgeeks.org/problems/set-bits0143/1
geeksforgeeks||Unique Number II|M|https://www.geeksforgeeks.org/problems/finding-the-numbers0215/1
geeksforgeeks||Find position of set bit|E|https://www.geeksforgeeks.org/problems/find-position-of-set-bit3706/1
geeksforgeeks||Copy Set Bits In A Range|E|https://www.geeksforgeeks.org/copy-set-bits-in-a-range/
geeksforgeeks||Calculate Square Of A Number Without Using And Pow|E|https://www.geeksforgeeks.org/calculate-square-of-a-number-without-using-and-pow/#:~:text=Given%20an%20integer%20n%2C%20calculate,*%2C%20%2F%20and%20pow().&text=A%20Simple%20Solution%20is%20to%20repeatedly%20add%20n%20to%20result.
geeksforgeeks||Divide Two Integers Without Using Multiplication Division Mod Operator|E|https://www.geeksforgeeks.org/divide-two-integers-without-using-multiplication-division-mod-operator/
geeksforgeeks||Power Set|M|https://www.geeksforgeeks.org/problems/power-set4302/1
# Trie & Bits > Lec 1 : Learn Bit Manipulation
tuf||Introduction to Bit Manipulation [Theory]|E|https://takeuforward.org/plus/dsa/problems/introduction-to-bits-and-tricks
tuf||Check if the i-th bit is set or not|E|https://takeuforward.org/plus/dsa/problems/check-if-the-i-th-bit-is-set-or-not
tuf||Check if a number is odd or not|E|https://takeuforward.org/plus/dsa/problems/check-if-a-number-is-odd-or-not
leetcode|231|Power of Two|E|https://leetcode.com/problems/power-of-two
tuf||Count the number of set bits|M|https://takeuforward.org/plus/dsa/problems/count-the-number-of-set-bits
hackerrank||Set/Unset the rightmost unset bit|E|https://www.hackerrank.com/challenges/maximizing-xor
tuf||Swap two numbers|E|https://takeuforward.org/plus/dsa/problems/swap-two-numbers
leetcode|29|Divide Two Integers|M|https://leetcode.com/problems/divide-two-integers
# Trie & Bits > Lec 2 : Interview Problems
leetcode|2220|Minimum Bit Flips to Convert Number|E|https://leetcode.com/problems/minimum-bit-flips-to-convert-number
tuf||Find xor of numbers from L to R|E|https://takeuforward.org/plus/dsa/problems/xor-of-numbers-in-a-given-range
tuf||Find the two numbers appearing odd number of times|M|https://takeuforward.org/plus/dsa/problems/single-number---iii
# Trie & Bits > Lec 3 : Advanced Maths
tuf||Print Prime Factors of a Number|M|https://takeuforward.org/plus/dsa/problems/prime-factorisation-of-a-number
# Trie & Bits > Lec 2: Problems
tuf||Implement Trie - 2 (Prefix Tree)|M|https://takeuforward.org/plus/dsa/problems/trie-implementation-and-advanced-operations
tuf||Longest String with All Prefixes|H|https://takeuforward.org/plus/dsa/problems/longest-word-with-all-prefixes
tuf||Number of Distinct Substrings in a String|M|https://takeuforward.org/plus/dsa/problems/number-of-distinct-substrings-in-a-string
leetcode|421|Maximum XOR of Two Numbers in an Array|M|https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array
leetcode|1707|Maximum XOR With an Element From Array|H|https://leetcode.com/problems/maximum-xor-with-an-element-from-array
# Math & Geometry > General
leetcode|48|Rotate Image|M|https://leetcode.com/problems/rotate-image
leetcode|54|Spiral Matrix|M|https://leetcode.com/problems/spiral-matrix
leetcode|73|Set Matrix Zeroes|M|https://leetcode.com/problems/set-matrix-zeroes
leetcode|202|Happy Number|E|https://leetcode.com/problems/happy-number
leetcode|66|Plus One|E|https://leetcode.com/problems/plus-one
leetcode|50|Pow(x, n)|M|https://leetcode.com/problems/powx-n
leetcode|43|Multiply Strings|M|https://leetcode.com/problems/multiply-strings
leetcode|2013|Detect Squares|M|https://leetcode.com/problems/detect-squares
# Programming Basics > Lec 1 : Things to Know in C++/Java/Python or any language
tuf||User Input / Output|E|https://takeuforward.org/plus/dsa/problems/input-output
tuf||Data Types|E|https://takeuforward.org/data-structure/data-types
tuf||If Else statements|E|https://takeuforward.org/plus/dsa/problems/if-elseif
tuf||Switch Statement|E|https://takeuforward.org/plus/dsa/problems/switch-case
tuf||For loops|E|https://takeuforward.org/for-loop/understanding-for-loop/
tuf||While loops|E|https://takeuforward.org/while-loop/while-loops-in-programming/
hackerrank||Functions (Pass by Reference and Value)|E|https://www.hackerrank.com/challenges/c-tutorial-functions/problem?isFullScreen=true
tuf||What are arrays, strings?|E|https://takeuforward.org/plus/dsa/problems/cpp
tuf||Time Complexity [Learn Basics, and then analyse in next Steps]|E|https://takeuforward.org/time-complexity/time-and-space-complexity-strivers-a2z-dsa-course/
# Programming Basics > Lec 4 : Know Basic Maths
tuf||Count Digits|E|https://takeuforward.org/plus/dsa/problems/count-all-digits-of-a-number
leetcode|9|Palindrome Number|E|https://leetcode.com/problems/palindrome-number
tuf||GCD Or HCF|E|https://takeuforward.org/plus/dsa/problems/gcd-of-two-numbers
leetcode|1134|Armstrong Number|E|https://leetcode.com/problems/armstrong-number
tuf||Print all Divisors|E|https://takeuforward.org/plus/dsa/problems/divisors-of-a-number
tuf||Check for Prime|M|https://takeuforward.org/plus/dsa/problems/check-for-prime-number
# Programming Basics > Lec 5 : Learn Basic Recursion
tuf||Understand recursion by print something N times|E|https://takeuforward.org/plus/dsa/problems/print-1-to-n-using-recursion
tuf||Print name N times using recursion|E|https://takeuforward.org/recursion/print-name-n-times-using-recursion/
tuf||Print 1 to N using recursion|E|https://takeuforward.org/recursion/introduction-to-recursion-understand-recursion-by-printing-something-n-times/
tuf||Print N to 1 using recursion|E|https://takeuforward.org/plus/dsa/problems/print-n-to-1-using-recursion
tuf||Sum of first N numbers|E|https://takeuforward.org/plus/dsa/problems/sum-of-first-n-numbers
tuf||Factorial of N numbers|E|https://takeuforward.org/plus/dsa/problems/factorial-of-a-given-number
leetcode|344|Reverse String|E|https://leetcode.com/problems/reverse-string
leetcode|509|Fibonacci Number|E|https://leetcode.com/problems/fibonacci-number
# Programming Basics > Lec 6 : Learn Basic Hashing
tuf||Counting frequencies of array elements|E|https://takeuforward.org/plus/dsa/problems/counting-frequencies-of-array-elements
leetcode|1838|Frequency of the Most Frequent Element|M|https://leetcode.com/problems/frequency-of-the-most-frequent-element
tuf||Hashing Theory|M|https://takeuforward.org/hashing/hashing-maps-time-complexity-collisions-division-rule-of-hashing-strivers-a2z-dsa-course/
# Programming Basics > Lec 3 : Learn STL/Java-Collections or similar thing in your language
tuf||C++ STL|M|https://takeuforward.org/c/c-stl-tutorial-most-frequent-used-stl-containers/
tuf||Java Collections|E|#
# Programming Basics > Lec 2 : Build-up Logical Thinking
tuf||Patterns|E|https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/
# Bonus & Misc > General
geeksforgeeks||Nearly Sorted Algorithm|E|https://www.geeksforgeeks.org/nearly-sorted-algorithm/
geeksforgeeks||How To Efficiently Sort A Big List Dates In 20s|E|https://www.geeksforgeeks.org/how-to-efficiently-sort-a-big-list-dates-in-20s/
geeksforgeeks||Find A Repeating And A Missing Number|E|https://www.geeksforgeeks.org/find-a-repeating-and-a-missing-number/
geeksforgeeks||Sort Array According Count Set Bits|E|https://www.geeksforgeeks.org/sort-array-according-count-set-bits/
geeksforgeeks||Minimum Swaps To Make Two Array Identical|E|https://www.geeksforgeeks.org/minimum-swaps-to-make-two-array-identical/
geeksforgeeks||Insert In Sorted And Non Overlapping Interval Array|E|https://www.geeksforgeeks.org/insert-in-sorted-and-non-overlapping-interval-array/
geeksforgeeks||3 Way Quicksort Dutch National Flag|E|https://www.geeksforgeeks.org/3-way-quicksort-dutch-national-flag/
geeksforgeeks||Match A Pattern And String Without Using Regular Expressions|E|https://www.geeksforgeeks.org/match-a-pattern-and-string-without-using-regular-expressions/
geeksforgeeks||Josephus Circle Using Circular Linked List|E|https://www.geeksforgeeks.org/josephus-circle-using-circular-linked-list/
geeksforgeeks||Find A Triplet From Three Linked Lists With Sum Equal To A Given Number|E|https://www.geeksforgeeks.org/find-a-triplet-from-three-linked-lists-with-sum-equal-to-a-given-number/
geeksforgeeks||Find Pair Given Sum Sorted Singly Linked Without Extra Space|E|https://www.geeksforgeeks.org/find-pair-given-sum-sorted-singly-linked-without-extra-space/
geeksforgeeks||Select A Random Node From A Singly Linked List|E|https://www.geeksforgeeks.org/select-a-random-node-from-a-singly-linked-list/
geeksforgeeks||Find First Non Repeating Character Stream Characters|E|https://www.geeksforgeeks.org/find-first-non-repeating-character-stream-characters/
geeksforgeeks||Implement Stack Using Priority Queue Or Heap|E|https://www.geeksforgeeks.org/implement-stack-using-priority-queue-or-heap/
geeksforgeeks||Sum Minimum Maximum Elements Subarrays Size K|E|https://www.geeksforgeeks.org/sum-minimum-maximum-elements-subarrays-size-k/
geeksforgeeks||Minimum Time Required So That All Oranges Become Rotten|E|https://www.geeksforgeeks.org/minimum-time-required-so-that-all-oranges-become-rotten/
geeksforgeeks||Efficiently Implement K Queues Single Array|E|https://www.geeksforgeeks.org/efficiently-implement-k-queues-single-array/
geeksforgeeks||Maximize Array Sun After K Negation Operations|E|https://www.geeksforgeeks.org/maximize-array-sun-after-k-negation-operations/
geeksforgeeks||Program For Shortest Job First Or Sjf Cpu Scheduling Set 1 Non Preemptive|E|https://www.geeksforgeeks.org/program-for-shortest-job-first-or-sjf-cpu-scheduling-set-1-non-preemptive/
geeksforgeeks||Maximum Sum Nodes Binary Tree No Two Adjacent|E|https://www.geeksforgeeks.org/maximum-sum-nodes-binary-tree-no-two-adjacent/
geeksforgeeks||Find Four Elements A B C And D In An Array Such That Ab Cd|E|https://www.geeksforgeeks.org/find-four-elements-a-b-c-and-d-in-an-array-such-that-ab-cd/
geeksforgeeks||Check If An Array Can Be Divided Into Pairs Whose Sum Is Divisible By K|E|https://www.geeksforgeeks.org/check-if-an-array-can-be-divided-into-pairs-whose-sum-is-divisible-by-k/
geeksforgeeks||A Data Structure Question|E|https://www.geeksforgeeks.org/a-data-structure-question/
geeksforgeeks||Find Number Of Employees Under Every Manager|E|https://www.geeksforgeeks.org/find-number-of-employees-under-every-manager/
geeksforgeeks||A Pancake Sorting Question|E|https://www.geeksforgeeks.org/a-pancake-sorting-question/
geeksforgeeks||Bridge In A Graph|E|https://www.geeksforgeeks.org/bridge-in-a-graph/
geeksforgeeks||Paths Travel Nodes Using Edgeseven Bridges Konigsberg|E|https://www.geeksforgeeks.org/paths-travel-nodes-using-edgeseven-bridges-konigsberg/
geeksforgeeks||Maximum sum Rectangle|H|https://www.geeksforgeeks.org/problems/maximum-sum-rectangle2948/1
geeksforgeeks||Painting the Fence|M|https://www.geeksforgeeks.org/problems/painting-the-fence3727/1
geeksforgeeks||Largest Independent Set Problem Dp 26|E|https://www.geeksforgeeks.org/largest-independent-set-problem-dp-26/
geeksforgeeks||Boolean Parenthesization|H|https://www.geeksforgeeks.org/problems/boolean-parenthesization5610/1
`;

// ===== State =====
const STORAGE_KEY = "dsa-tracker:v3";
const state = { progress: {}, customQuestions: [], removed: [] };

const filters = { search: "", status: "all", difficulty: "all" };
let collapsedTopics = new Set();
let seenTopics = new Set();
let highlightNum = null;
let scrollTarget = null;
let activeView = "dashboard";
try { activeView = localStorage.getItem("dsa-view") || "dashboard"; } catch (e) {}
let firebaseUser = null;
let applyingRemote = false;
let syncUnsubscribe = null;
let lastRemoteUpdateAt = 0;
let syncTimer = null;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const KNOWN_PLATFORMS = new Set([
  "leetcode", "geeksforgeeks", "tuf", "interviewbit", "hackerrank", "hackerearth", "spoj", "codeforces"
]);

function normalizeQuestion(q) {
  if (!q || typeof q !== "object") return null;
  const platform = String(q.platform || "leetcode").trim().toLowerCase() || "leetcode";
  const numRaw = q.num === null || q.num === undefined ? "" : String(q.num).trim();
  const num = numRaw === "" ? null : Number(numRaw);
  if (numRaw !== "" && !Number.isFinite(num)) return null;
  const title = String(q.title || "").trim();
  const difficulty = String(q.difficulty || "").trim().toUpperCase();
  const topic = String(q.topic || "Uncategorized").trim() || "Uncategorized";
  const section = String(q.section || "General").trim() || "General";
  const url = String(q.url || "").trim();
  if (!title || !["E", "M", "H"].includes(difficulty)) return null;
  let id = num !== null ? String(num) : (url || title);
  let link = url;
  if (!link && platform === "leetcode" && num !== null) {
    link = "https://leetcode.com/problems/" + slugifyTitle(title) + "/";
  }
  return { platform, num, id, title, difficulty, topic, section, url: link };
}

function parseQuestions(text) {
  const out = [];
  let topic = null;
  let section = null;
  for (const raw of String(text).split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("#")) {
      const parts = line.slice(1).split(">");
      topic = parts[0] ? parts[0].trim() : null;
      section = parts[1] ? parts[1].trim() : null;
      continue;
    }
    const bits = line.split("|");
    let platform = "leetcode";
    let numStr = "";
    let title = "";
    let difficulty = "";
    let url = "";
    if (bits.length === 3) {
      numStr = bits[0].trim();
      title = bits[1].trim();
      difficulty = bits[2].trim().toUpperCase();
    } else if (bits.length === 4) {
      if (KNOWN_PLATFORMS.has(bits[0].trim().toLowerCase())) {
        platform = bits[0].trim().toLowerCase();
        numStr = bits[1].trim();
        title = bits[2].trim();
        difficulty = bits[3].trim().toUpperCase();
      } else {
        platform = "leetcode";
        numStr = bits[0].trim();
        title = bits[1].trim();
        difficulty = bits[2].trim().toUpperCase();
        url = bits[3].trim();
      }
    } else if (bits.length >= 5) {
      platform = bits[0].trim().toLowerCase();
      numStr = bits[1].trim();
      title = bits[2].trim();
      difficulty = bits[3].trim().toUpperCase();
      url = bits.slice(4).join("|").trim();
    } else {
      continue;
    }
    if (!title || !["E", "M", "H"].includes(difficulty)) continue;
    out.push({ platform, num: numStr, title, difficulty, topic: topic || "Uncategorized", section: section || "General", url });
  }
  return out;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        state.progress = (parsed.progress && typeof parsed.progress === "object") ? parsed.progress : {};
        state.customQuestions = Array.isArray(parsed.customQuestions) ? parsed.customQuestions : [];
        state.removed = Array.isArray(parsed.removed) ? parsed.removed : [];
      }
    }
  } catch (e) {}
  state.customQuestions = (state.customQuestions || []).map(normalizeQuestion).filter(Boolean);
  state.removed = (state.removed || []).map(String);
  if (!state.progress || typeof state.progress !== "object") state.progress = {};
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
  if (firebaseUser && !applyingRemote) scheduleSync();
}

function starterQuestions() {
  return parseQuestions(STARTER_QUESTIONS).map(normalizeQuestion).filter(Boolean);
}

function listQuestions() {
  const base = starterQuestions();
  const custom = (state.customQuestions || []).map(normalizeQuestion).filter(Boolean);
  const merged = [];
  const seen = new Set();
  for (const q of [...base, ...custom]) {
    if (!q || seen.has(q.id)) continue;
    seen.add(q.id);
    merged.push(q);
  }
  const removed = new Set(state.removed || []);
  return merged.filter((q) => !removed.has(q.id));
}

function topicOrder() {
  const all = [...TOPIC_ORDER];
  for (const q of listQuestions()) {
    if (!all.includes(q.topic)) all.push(q.topic);
  }
  return all;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function slugifyTitle(title) {
  return String(title).toLowerCase().replace(/'/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function getProgress(id) {
  const entry = state.progress && state.progress[String(id)];
  if (entry && typeof entry === "object") {
    return { solved: !!entry.solved, solvedAt: entry.solvedAt || null, starred: !!entry.starred };
  }
  return { solved: false, solvedAt: null, starred: false };
}

function setManageStatus(message) {
  const el = document.getElementById("manageStatus");
  if (el) el.textContent = message;
}

function groupSections(questions) {
  const order = [];
  const map = new Map();
  for (const q of questions) {
    if (!map.has(q.section)) {
      map.set(q.section, []);
      order.push(q.section);
    }
    map.get(q.section).push(q);
  }
  return order.map((section) => ({ section, questions: map.get(section) }));
}

function matches(q) {
  const term = filters.search.trim().toLowerCase();
  if (term && !(String(q.title).toLowerCase().includes(term) || String(q.num || "").includes(term) || String(q.platform || "").includes(term))) return false;
  const progress = getProgress(q.id);
  if (filters.status === "unsolved" && progress.solved) return false;
  if (filters.status === "marked" && !progress.starred) return false;
  if (filters.difficulty !== "all" && q.difficulty !== filters.difficulty) return false;
  return true;
}

function nextUnsolved() {
  for (const q of listQuestions()) {
    if (!getProgress(q.id).solved) return q;
  }
  return null;
}

function renderRow(q) {
  if (!matches(q)) return "";
  const progress = getProgress(q.id);
  const highlightClass = highlightNum === q.id ? "highlight" : "";
  const link = q.url || "#";
  const numLabel = q.num !== null ? " #" + q.num : "";
  return `
    <div class="q-row ${highlightClass}" data-qid="${escapeHtml(q.id)}" data-qnum="${q.num !== null ? q.num : ""}">
      <input type="checkbox" data-action="toggle-solved" data-qid="${escapeHtml(q.id)}" ${progress.solved ? "checked" : ""} aria-label="Mark ${escapeHtml(q.title)} solved" />
      <a class="q-title" href="${link}" target="_blank" rel="noopener noreferrer">${escapeHtml(q.title)}<span class="subtle">${numLabel}</span></a>
      <span class="diff ${q.difficulty}">${q.difficulty}</span>
      <button type="button" class="star ${progress.starred ? "active" : ""}" data-action="star" data-qid="${escapeHtml(q.id)}" aria-label="Mark for revision" aria-pressed="${progress.starred}">${progress.starred ? "★" : "☆"}</button>
      <button type="button" class="remove" data-action="remove" data-qid="${escapeHtml(q.id)}" aria-label="Remove question">✕</button>
    </div>
  `;
}

function dateKey(date) {
  const d = date instanceof Date ? date : new Date(date);
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function activityMap() {
  const map = new Map();
  for (const q of listQuestions()) {
    const progress = getProgress(q.id);
    if (progress.solved && progress.solvedAt) {
      const key = dateKey(progress.solvedAt);
      map.set(key, (map.get(key) || 0) + 1);
    }
  }
  return map;
}

function currentStreak(map) {
  const data = map || activityMap();
  let streak = 0;
  for (let i = 0; ; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    if ((data.get(dateKey(d)) || 0) > 0) streak += 1;
    else break;
  }
  return streak;
}

function renderDashboard() {
  const map = activityMap();
  const streak = currentStreak(map);
  const streakEl = document.getElementById("streakCount");
  const todayEl = document.getElementById("todayCount");
  const totalEl = document.getElementById("totalCount");
  if (streakEl) streakEl.textContent = String(streak);
  if (todayEl) todayEl.textContent = String(map.get(dateKey(new Date())) || 0);
  if (totalEl) totalEl.textContent = String(listQuestions().filter((q) => getProgress(q.id).solved).length);

  const chart = document.getElementById("activityChart");
  if (chart) {
    const days = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      days.push({ key: dateKey(d), label: d.getDate(), count: map.get(dateKey(d)) || 0 });
    }
    const max = Math.max(1, ...days.map((day) => day.count));
    chart.innerHTML = days.map((day) => `
      <div class="chart-col" title="${day.count} solved on ${day.key}">
        <div class="chart-bar" style="height:${Math.max(4, (day.count / max) * 100)}%"></div>
        <span>${day.label}</span>
      </div>
    `).join("");
  }

  const title = document.getElementById("calendarTitle");
  const grid = document.getElementById("calendarGrid");
  if (title && grid) {
    const first = new Date(calendarYear, calendarMonth, 1);
    title.textContent = first.toLocaleString(undefined, { month: "long", year: "numeric" });
    const todayKey = dateKey(new Date());
    const firstDay = first.getDay();
    const lastDate = new Date(calendarYear, calendarMonth + 1, 0).getDate();
    let html = "<div class='cal-head-row'>" + ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => `<div class="cal-head">${d}</div>`).join("") + "</div>";
    for (let i = 0; i < firstDay; i++) html += '<div class="cal-day empty"></div>';
    for (let day = 1; day <= lastDate; day++) {
      const key = dateKey(new Date(calendarYear, calendarMonth, day));
      const count = map.get(key) || 0;
      html += `<div class="cal-day ${count > 0 ? "solved" : ""} ${key === todayKey ? "today" : ""}" title="${count} solved">${day}</div>`;
    }
    grid.innerHTML = html;
  }
}

let calendarYear = new Date().getFullYear();
let calendarMonth = new Date().getMonth();

function render() {
  const questions = listQuestions();
  const topics = topicOrder();

  for (const topic of topics) {
    if (!seenTopics.has(topic)) {
      seenTopics.add(topic);
      if (topic !== "Array") collapsedTopics.add(topic);
    }
  }

  const overallEl = document.getElementById("overall");
  if (overallEl) {
    const total = questions.length;
    const solved = questions.filter((q) => getProgress(q.id).solved).length;
    const percent = total ? Math.round((solved / total) * 100) : 0;
    overallEl.innerHTML = `
      <div class="progress-line"><strong>${percent}%</strong><div class="bar"><div class="fill" style="width:${percent}%"></div></div><span>${solved} of ${total} solved</span></div>
      <p class="subtle">Tracked across ${topics.length} topics.</p>
    `;
  }

  const roadmapEl = document.getElementById("roadmap");
  const nextQ = nextUnsolved();
  if (roadmapEl) {
    roadmapEl.innerHTML = topics.map((topic) => {
      const topicQuestions = questions.filter((q) => q.topic === topic);
      const total = topicQuestions.length;
      const solved = topicQuestions.filter((q) => getProgress(q.id).solved).length;
      const percent = total ? Math.round((solved / total) * 100) : 0;
      const isNext = nextQ && nextQ.topic === topic;
      return `<button type="button" class="${isNext ? "next" : ""}" data-action="roadmap" data-topic="${escapeHtml(topic)}" title="${escapeHtml(topic)}: ${solved}/${total}" aria-label="Open ${escapeHtml(topic)} topic">
        <span class="fill-segment" style="width:${percent}%"></span>
      </button>`;
    }).join("");
  }

  const nextUpEl = document.getElementById("nextUp");
  if (nextUpEl) {
    nextUpEl.textContent = nextQ ? `Next up: ${nextQ.title}${nextQ.num !== null ? " #" + nextQ.num : ""}` : "All caught up!";
  }
  const continueBtn = document.querySelector('[data-action="continue"]');
  if (continueBtn) continueBtn.disabled = !nextQ;

  const topicsEl = document.getElementById("topics");
  if (topicsEl) {
    topicsEl.innerHTML = topics.map((topic) => {
      const topicQuestions = questions.filter((q) => q.topic === topic);
      if (!topicQuestions.length) return "";
      const sections = groupSections(topicQuestions);
      const total = topicQuestions.length;
      const solved = topicQuestions.filter((q) => getProgress(q.id).solved).length;
      const percent = total ? Math.round((solved / total) * 100) : 0;
      const open = !collapsedTopics.has(topic);
      return `
        <article class="topic" data-topic="${escapeHtml(topic)}">
          <button type="button" class="topic-head" data-action="toggle-topic" data-topic="${escapeHtml(topic)}" aria-expanded="${open}">
            <span>${escapeHtml(topic)}</span>
            <span class="topic-progress">${solved}/${total}<div class="bar"><div class="fill" style="width:${percent}%"></div></div></span>
          </button>
          <div class="topic-body ${open ? "" : "collapsed"}">
            ${sections.map((section) => {
              const visibleCount = section.questions.filter(matches).length;
              const sectionTotal = section.questions.length;
              const sectionSolved = section.questions.filter((q) => getProgress(q.id).solved).length;
              const sectionPercent = sectionTotal ? Math.round((sectionSolved / sectionTotal) * 100) : 0;
              return `
                <section class="section">
                  <h3>
                    <span>${escapeHtml(section.section)}</span>
                    <span class="section-progress">${sectionSolved}/${sectionTotal}<span class="bar mini"><span class="fill" style="width:${sectionPercent}%"></span></span></span>
                  </h3>
                  ${section.questions.map(renderRow).join("")}
                  ${visibleCount ? "" : '<p class="subtle">No questions match.</p>'}
                </section>
              `;
            }).join("")}
          </div>
        </article>
      `;
    }).join("");
  }

  renderDashboard();

  const localTarget = scrollTarget;
  scrollTarget = null;
  requestAnimationFrame(() => {
    if (!localTarget) return;
    let el = null;
    if (localTarget.kind === "row") {
      el = Array.from(document.querySelectorAll(".q-row")).find((node) => node.dataset.qid === String(localTarget.id));
    } else if (localTarget.kind === "topic") {
      el = Array.from(document.querySelectorAll(".topic")).find((node) => node.dataset.topic === localTarget.id);
    }
    if (el) el.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
  });
}

// ===== Events =====
document.addEventListener("input", (event) => {
  if (event.target && event.target.id === "search") {
    filters.search = event.target.value;
    render();
  }
});

document.addEventListener("change", (event) => {
  const target = event.target;
  if (!target) return;
  if (target.id === "statusFilter") {
    filters.status = target.value;
    render();
    return;
  }
  if (target.id === "difficultyFilter") {
    filters.difficulty = target.value;
    render();
    return;
  }
  if (target.matches('[data-action="toggle-solved"]')) {
    const id = target.dataset.qid;
    const progress = getProgress(id);
    progress.solved = target.checked;
    progress.solvedAt = target.checked ? new Date().toISOString() : null;
    state.progress[String(id)] = progress;
    saveState();
    render();
  }
});

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;

  if (action === "view") {
    activeView = button.dataset.view || "dashboard";
    try { localStorage.setItem("dsa-view", activeView); } catch (e) {}
    updateViews();
    return;
  }

  if (action === "show-login") {
    const overlay = document.getElementById("authOverlay");
    if (overlay) overlay.classList.remove("hidden");
    return;
  }

  if (action === "guest-mode" || action === "close-login") {
    const overlay = document.getElementById("authOverlay");
    if (overlay) overlay.classList.add("hidden");
    return;
  }

  if (action === "firebase-login") {
    handleFirebaseLogin();
    return;
  }

  if (action === "sign-out") {
    handleFirebaseSignOut();
    return;
  }

  if (action === "toggle-topic") {
    const topic = button.dataset.topic;
    const opening = collapsedTopics.has(topic);
    if (opening) {
      for (const t of topicOrder()) if (t !== topic) collapsedTopics.add(t);
      collapsedTopics.delete(topic);
    } else {
      collapsedTopics.add(topic);
    }
    render();
    return;
  }

  if (action === "cal-prev") {
    calendarMonth -= 1;
    if (calendarMonth < 0) {
      calendarMonth = 11;
      calendarYear -= 1;
    }
    render();
    return;
  }

  if (action === "cal-next") {
    calendarMonth += 1;
    if (calendarMonth > 11) {
      calendarMonth = 0;
      calendarYear += 1;
    }
    render();
    return;
  }

  if (action === "roadmap") {
    const topic = button.dataset.topic;
    for (const t of topicOrder()) if (t !== topic) collapsedTopics.add(t);
    collapsedTopics.delete(topic);
    scrollTarget = { kind: "topic", id: topic };
    render();
    return;
  }

  if (action === "continue") {
    const q = nextUnsolved();
    if (!q) return;
    for (const t of topicOrder()) if (t !== q.topic) collapsedTopics.add(t);
    collapsedTopics.delete(q.topic);
    highlightNum = q.id;
    scrollTarget = { kind: "row", id: q.id };
    render();
    setTimeout(() => {
      if (highlightNum === q.id) {
        highlightNum = null;
        render();
      }
    }, 1600);
    return;
  }

  if (action === "star") {
    const id = button.dataset.qid;
    const progress = getProgress(id);
    progress.starred = !progress.starred;
    state.progress[String(id)] = progress;
    saveState();
    render();
    return;
  }

  if (action === "remove") {
    const id = button.dataset.qid;
    if (!state.removed.includes(id)) state.removed.push(id);
    saveState();
    render();
    return;
  }

  if (action === "bulk-add") {
    const textarea = document.getElementById("bulkInput");
    const parsed = parseQuestions(textarea ? textarea.value : "").map(normalizeQuestion).filter(Boolean);
    const existing = new Set([...starterQuestions(), ...(state.customQuestions || [])].map((q) => q.id));
    const removedSet = new Set(state.removed || []);
    let added = 0;
    let skipped = 0;
    for (const q of parsed) {
      if (removedSet.has(q.id) || existing.has(q.id)) {
        skipped += 1;
        continue;
      }
      state.customQuestions.push(q);
      existing.add(q.id);
      added += 1;
    }
    if (textarea) textarea.value = "";
    saveState();
    setManageStatus(`Added ${added} question(s), skipped ${skipped}.`);
    render();
    return;
  }

  if (action === "restore-removed") {
    const count = (state.removed || []).length;
    state.removed = [];
    saveState();
    setManageStatus(`Restored ${count} removed question(s).`);
    render();
    return;
  }

  if (action === "export-backup") {
    const backup = {
      version: 3,
      exportedAt: new Date().toISOString(),
      progress: state.progress,
      customQuestions: state.customQuestions,
      removed: state.removed
    };
    const box = document.getElementById("backupBox");
    if (box) box.value = JSON.stringify(backup, null, 2);
    setManageStatus("Backup exported.");
    return;
  }

  if (action === "import-backup") {
    const box = document.getElementById("backupBox");
    try {
      const data = JSON.parse(box ? box.value : "");
      if (!data || typeof data !== "object") throw new Error("Invalid JSON");
      state.progress = (data.progress && typeof data.progress === "object") ? data.progress : {};
      state.customQuestions = Array.isArray(data.customQuestions) ? data.customQuestions.map(normalizeQuestion).filter(Boolean) : [];
      state.removed = Array.isArray(data.removed) ? data.removed.map(String) : [];
      saveState();
      setManageStatus("Backup imported.");
      render();
    } catch (e) {
      setManageStatus("Import failed: " + e.message);
    }
    return;
  }
});

async function getFirebaseModules() {
  if (window.__fbMods) return window.__fbMods;
  const appMod = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js");
  const authMod = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js");
  window.__fbMods = { app: appMod, auth: authMod };
  return window.__fbMods;
}

function setAccountStatus(text) {
  const el = document.getElementById("accountStatus");
  if (el) el.textContent = text;
}

function hasFirebaseConfig() {
  return !!(window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey);
}

function updateAccountButtons() {
  const panel = document.querySelector(".account-panel");
  if (panel) panel.style.display = "";
  const signIn = document.querySelector('[data-action="show-login"]');
  const signOut = document.querySelector('[data-action="sign-out"]');
  if (signIn) signIn.classList.toggle("hidden", !!firebaseUser);
  if (signOut) signOut.classList.toggle("hidden", !firebaseUser);
}

async function initFirebaseAuth() {
  if (!window.FIREBASE_CONFIG || !window.FIREBASE_CONFIG.apiKey) return;
  try {
    const mods = await getFirebaseModules();
    if (!window.__fbApp) {
      window.__fbApp = mods.app.initializeApp(window.FIREBASE_CONFIG, "tracker");
    }
    const auth = mods.auth.getAuth(window.__fbApp);
    mods.auth.onAuthStateChanged(auth, (user) => {
      firebaseUser = user;
      updateAccountButtons();
      if (user) { resetIfDifferentAccount(user); startSync(user); }
      else {
        stopSync();
        lastRemoteUpdateAt = 0;
      }
    });
  } catch (e) {
    setAccountStatus("Firebase unavailable");
    updateAccountButtons();
  }
}

async function handleFirebaseLogin() {
  const email = (document.getElementById("authEmail") || {}).value || "";
  const password = (document.getElementById("authPassword") || {}).value || "";
  const status = document.getElementById("authStatus");
  if (!hasFirebaseConfig()) return;
  try {
    const mods = await getFirebaseModules();
    if (!window.__fbApp) window.__fbApp = mods.app.initializeApp(window.FIREBASE_CONFIG, "tracker");
    const auth = mods.auth.getAuth(window.__fbApp);
    await mods.auth.signInWithEmailAndPassword(auth, email, password);
    const overlay = document.getElementById("authOverlay");
    if (overlay) overlay.classList.add("hidden");
    if (status) status.textContent = "";
  } catch (e) {
    if (status) status.textContent = e.message || "Sign-in failed.";
  }
}

// Local data belongs to the last account that signed in on this browser.
// If a different account signs in, start empty so the two accounts never mix.
function resetIfDifferentAccount(user) {
  let last = null;
  try { last = localStorage.getItem("dsa-last-uid"); } catch (e) {}
  if (last && last !== user.uid) {
    applyingRemote = true;
    state.progress = {};
    state.customQuestions = [];
    state.removed = [];
    saveState();
    applyingRemote = false;
    render();
  }
  try { localStorage.setItem("dsa-last-uid", user.uid); } catch (e) {}
}

async function handleFirebaseSignOut() {
  if (!window.__fbMods || !window.__fbApp) return;
  try {
    await window.__fbMods.auth.signOut(window.__fbMods.auth.getAuth(window.__fbApp));
  } catch (e) {}
  stopSync();
  lastRemoteUpdateAt = 0;
  firebaseUser = null;
  updateAccountButtons();
}

async function getFirestore() {
  if (window.__fbFirestore) return window.__fbFirestore;
  const mods = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js");
  const db = mods.getFirestore(window.__fbApp);
  window.__fbFirestore = { mods, db };
  return window.__fbFirestore;
}

function applyRemoteState(data) {
  applyingRemote = true;
  try {
    if (data && data.progress && typeof data.progress === "object") state.progress = data.progress;
    if (Array.isArray(data && data.customQuestions)) {
      state.customQuestions = data.customQuestions.map(normalizeQuestion).filter(Boolean);
    }
    if (Array.isArray(data && data.removed)) state.removed = data.removed.map(String);
    saveState();
    render();
  } catch (e) {}
  applyingRemote = false;
}

function scheduleSync() {
  if (!firebaseUser || applyingRemote) return;
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(async () => {
    if (!firebaseUser || applyingRemote) return;
    try {
      const fs = await getFirestore();
      const now = Date.now();
      const ref = fs.mods.doc(fs.db, "trackers", firebaseUser.uid);
      await fs.mods.setDoc(ref, {
        progress: state.progress,
        customQuestions: state.customQuestions,
        removed: state.removed,
        updatedAt: now
      }, { merge: true });
      lastRemoteUpdateAt = Math.max(lastRemoteUpdateAt, now);
    } catch (e) {
      console.warn("Sync push failed", e);
    }
  }, 900);
}

async function startSync(user) {
  if (!user) return;
  try {
    const fs = await getFirestore();
    const ref = fs.mods.doc(fs.db, "trackers", user.uid);
    if (syncUnsubscribe) syncUnsubscribe();
    syncUnsubscribe = fs.mods.onSnapshot(ref, (snapshot) => {
      if (!snapshot.exists()) {
        scheduleSync();
        return;
      }
      const data = snapshot.data() || {};
      const remoteUpdatedAt = Number(data.updatedAt || 0);
      if (remoteUpdatedAt > lastRemoteUpdateAt) {
        lastRemoteUpdateAt = remoteUpdatedAt;
        applyRemoteState(data);
      }
    });
  } catch (e) {
    console.warn("Sync subscribe failed", e);
  }
}

function stopSync() {
  if (syncUnsubscribe) {
    syncUnsubscribe();
    syncUnsubscribe = null;
  }
}

function updateViews() {
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("hidden", view.id !== "view-" + activeView);
  });
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === activeView);
  });
}

// ===== Init =====
loadState();
try { localStorage.setItem("dsa-view", activeView); } catch (e) {}
updateViews();
updateAccountButtons();
initFirebaseAuth();
render();

// Close the sign-in card with Esc or by clicking the dark backdrop.
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const o = document.getElementById("authOverlay");
    if (o) o.classList.add("hidden");
  }
});
const authOverlayEl = document.getElementById("authOverlay");
if (authOverlayEl) {
  authOverlayEl.addEventListener("click", (e) => {
    if (e.target === authOverlayEl) authOverlayEl.classList.add("hidden");
  });
}
