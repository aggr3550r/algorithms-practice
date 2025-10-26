const binarySearch = (haystack: number[], needle: number) => {
  haystack = haystack.sort((a, b) => a - b);
  let low = 0;
  let high = haystack.length - 1;

  while (low < high) {
    let mid = Math.floor((low + high) / 2);

    if (haystack[mid] === needle) {
      return mid;
    }

    if (haystack[mid] > needle) {
      high = mid;
    } else if (haystack[mid] < needle) {
      low = mid;
    }
  }

  return -1;
};

// Example usage:
const result = binarySearch([1, 2, 3, 4, 5, 6, 7, 8, 9], 5);

console.log(result);
