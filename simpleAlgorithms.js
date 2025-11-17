const dataset = [42, 17, 8, 91, 30, 55, 14, 60];

// BUBBLE SORT IMPLEMENTATION
function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    // passes
    for (let j = 0; j < n - i - 1; j++) {
      // compare adjacent
      if (arr[j] > arr[j + 1]) {
        // if out of order
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]; // swap
      }
    }
  }
  return arr;
}
const bubbleDataset = bubbleSort([...dataset]);
console.log("Bubble Sort :", bubbleDataset);

// INSERTION SORT IMPLEMENTATION
function insertionSort(arr) {
  let n = arr.length;
  for (let i = 1; i < n; i++) {
    let key = arr[i]; // element to insert
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j]; // shift larger element
      j--;
    }
    arr[j + 1] = key; // insert key
  }
  return arr;
}
const insertionDataset = insertionSort(dataset);
console.log("Insertion Sort :", insertionDataset);

// SELECTION SORT IMPLEMENTATION
function selectionSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    // unsorted portion
    let minIndex = i; // assume current is smallest
    for (let j = i + 1; j < n; j++) {
      // search for smaller
      if (arr[j] < arr[minIndex]) minIndex = j;
    }
    [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]]; // swap
  }
  return arr;
}
const selectionDataset = selectionSort([...dataset]);
console.log("Selection Sort :", selectionDataset);
