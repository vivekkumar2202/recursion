function mergeSort(i, j, arr) {
    if ( i > j) return [];
    if (i === j) return [arr[i]];

    let mid = Math.floor((i + j) / 2);
    let left = mergeSort(i, mid, arr);
    let right = mergeSort(mid + 1, j, arr);
    let auxArray = []
    let a = 0;
    let b = 0;
    while (a < left.length && b < right.length) {
        if (left[a] < right[b]) auxArray.push(left[a++]);
        else auxArray.push(right[b++]);
    }

    while (a < left.length) {
        auxArray.push(left[a++]);
    }

    while (b < right.length) {
        auxArray.push(right[b++]);
    }

    return auxArray;
}

console.log(mergeSort(0, -1, []));
console.log(mergeSort(0, 0, [73]));
console.log(mergeSort(0, 4, [1, 2, 3, 4, 5]));
console.log(mergeSort(0, 7, [3, 2, 1, 13, 8, 5, 0, 1]));
console.log(mergeSort(0, 3, [105, 79, 100, 110]));