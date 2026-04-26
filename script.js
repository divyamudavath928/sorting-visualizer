// Expanded array with 9 elements
let array = [50, 30, 70, 10, 90, 40, 20, 60, 80];
let steps = [];
let currentStep = 0;

function renderBars(arr, active = [], sorted = []) {
  const bars = document.getElementById("bars");
  bars.innerHTML = "";
  arr.forEach((val, i) => {
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = val * 5 + "px";
    bar.style.width = "40px";
    bar.textContent = val;
    if (active.includes(i)) bar.classList.add("active");
    if (sorted.includes(i)) bar.classList.add("sorted");
    bars.appendChild(bar);
  });
}

// Bubble Sort
function bubbleSortSteps(arr) {
  let a = [...arr];
  let steps = [];
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
      steps.push({arr: [...a], active: [j, j+1], sorted: []});
      if (a[j] > a[j+1]) {
        [a[j], a[j+1]] = [a[j+1], a[j]];
        steps.push({arr: [...a], active: [j, j+1], sorted: []});
      }
    }
    steps.push({arr: [...a], active: [], sorted: Array.from({length: i+1}, (_, k) => a.length-k-1)});
  }
  return steps;
}

// Selection Sort
function selectionSortSteps(arr) {
  let a = [...arr];
  let steps = [];
  for (let i = 0; i < a.length; i++) {
    let minIdx = i;
    for (let j = i+1; j < a.length; j++) {
      steps.push({arr: [...a], active: [minIdx, j], sorted: Array.from({length: i}, (_, k) => k)});
      if (a[j] < a[minIdx]) {
        minIdx = j;
      }
    }
    [a[i], a[minIdx]] = [a[minIdx], a[i]];
    steps.push({arr: [...a], active: [i, minIdx], sorted: Array.from({length: i+1}, (_, k) => k)});
  }
  return steps;
}

// Insertion Sort
function insertionSortSteps(arr) {
  let a = [...arr];
  let steps = [];
  for (let i = 1; i < a.length; i++) {
    let key = a[i];
    let j = i - 1;
    while (j >= 0 && a[j] > key) {
      steps.push({arr: [...a], active: [j, j+1], sorted: Array.from({length: i}, (_, k) => k)});
      a[j+1] = a[j];
      j--;
      steps.push({arr: [...a], active: [j+1], sorted: Array.from({length: i}, (_, k) => k)});
    }
    a[j+1] = key;
    steps.push({arr: [...a], active: [j+1], sorted: Array.from({length: i+1}, (_, k) => k)});
  }
  return steps;
}

function startSort() {
  const algo = document.getElementById("algorithm").value;
  if (algo === "bubble") steps = bubbleSortSteps(array);
  else if (algo === "selection") steps = selectionSortSteps(array);
  else if (algo === "insertion") steps = insertionSortSteps(array);
  currentStep = 0;
  renderBars(array);
}

function nextStep() {
  if (currentStep < steps.length) {
    const s = steps[currentStep];
    renderBars(s.arr, s.active, s.sorted);
    currentStep++;
  }
}

function prevStep() {
  if (currentStep > 0) {
    currentStep--;
    const s = steps[currentStep];
    renderBars(s.arr, s.active, s.sorted);
  }
}

renderBars(array);
