const dataset = [42, 17, 8, 91, 30, 55, 14, 60];

console.log("EFFECTIVE SORTING ALGORITHMS...");

// MERGE SORT IMPLEMENTATION
function mergeSort(arr) {
  if (arr.length <= 1) return arr; // base case
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);

  function merge(left, right) {
    let result = [];
    let i = 0,
      j = 0;
    while (i < left.length && j < right.length) {
      if (left[i] < right[j]) result.push(left[i++]);
      else result.push(right[j++]);
    }
    return result.concat(left.slice(i)).concat(right.slice(j));
  }
}
const mergeDataset = mergeSort(dataset);
console.log("Merged Dataset:", mergeDataset);

// QUICK SORT IMPLEMENTATION
function quickSort(arr) {
  if (arr.length <= 1) return arr; // base case
  const pivot = arr[arr.length - 1];
  const left = [];
  const right = [];
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] < pivot) left.push(arr[i]);
    else right.push(arr[i]);
  }
  return [...quickSort(left), pivot, ...quickSort(right)];
}
const quickDataset = quickSort([...dataset]);
console.log("Quick Sort :", quickDataset);

// HEAP SORT IMPLEMENTATION
function heapSort(arr) {
  const n = arr.length;

  function heapify(arr, n, i) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    if (left < n && arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;

    if (largest !== i) {
      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      heapify(arr, n, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(arr, n, i); // build heap

  for (let i = n - 1; i >= 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]]; // move max to end
    heapify(arr, i, 0); // rebuild heap
  }

  return arr;
}
const heapData = heapSort([...dataset]);
console.log("Heap Sort:", heapData);

// COUNTING SORT IMPLEMENTATION
function countingSort(arr) {
  if (arr.length === 0) return arr;
  const max = Math.max(...arr);
  const count = new Array(max + 1).fill(0);

  for (let num of arr) count[num]++; // count occurrences

  let sortedIndex = 0;
  for (let i = 0; i < count.length; i++) {
    while (count[i] > 0) {
      arr[sortedIndex++] = i; // place in sorted array
      count[i]--;
    }
  }
  return arr;
}
const countingData = countingSort([...dataset]);
console.log("Counting Sort:", countingData);

// RADIX SORT IMPLEMENTATION
function radixSort(arr) {
  const maxNum = Math.max(...arr);

  let digitPlace = 1;
  while (Math.floor(maxNum / digitPlace) > 0) {
    countingSortByDigit(arr, digitPlace);
    digitPlace *= 10;
  }
  return arr;
}

// Counting sort used for each digit position
function countingSortByDigit(arr, digitPlace) {
  const n = arr.length;
  const output = new Array(n).fill(0);
  const count = new Array(10).fill(0);

  // Count occurrences of each digit
  for (let i = 0; i < n; i++) {
    const digit = Math.floor(arr[i] / digitPlace) % 10;
    count[digit]++;
  }

  // Prefix sum (cumulative count)
  for (let i = 1; i < 10; i++) {
    count[i] += count[i - 1];
  }

  // Build output array (stable sorting)
  for (let i = n - 1; i >= 0; i--) {
    const digit = Math.floor(arr[i] / digitPlace) % 10;
    output[count[digit] - 1] = arr[i];
    count[digit]--;
  }

  // Copy back to original array
  for (let i = 0; i < n; i++) {
    arr[i] = output[i];
  }
}
const radixDataset = radixSort([...dataset]);
console.log("Radix Sort  :", radixDataset);

// BUCKET SORT IMPLEMENTATION
function bucketSort(arr, bucketSize = 5) {
  if (arr.length === 0) return arr;

  let min = Math.min(...arr);
  let max = Math.max(...arr);

  // Number of buckets
  const bucketCount = Math.floor((max - min) / bucketSize) + 1;
  const buckets = Array.from({ length: bucketCount }, () => []);

  // Distribute values into buckets
  for (let num of arr) {
    const bucketIndex = Math.floor((num - min) / bucketSize);
    buckets[bucketIndex].push(num);
  }

  // Sort each bucket and merge
  const result = [];
  for (let bucket of buckets) {
    bucket.sort((a, b) => a - b); // simple internal sort
    result.push(...bucket);
  }

  return result;
}
const bucketDataset = bucketSort([...dataset]);
console.log("Bucket Sort :", bucketDataset);
