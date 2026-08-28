const getIntersection = (arr1, arr2) => {
  const set1 = new Set(arr1);
  const result = new Set();
  for (const num of arr2) {
    if (set1.has(num)) {
      result.add(num);
    }
  }
  return [...result];
};

const arrayA = [3, 7, 12, 1, 15, 8, 19, 4, 11, 20, 6, 14, 9, 2, 17];
const arrayB = [18, 7, 5, 12, 10, 8, 16, 20, 2, 13, 1, 9, 15, 6, 11];

// 7, 12, 8, 20, 2, 1, 9, 15, 6, 11

console.log(getIntersection(arrayA, arrayB));
