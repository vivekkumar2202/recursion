function fibs(n) {
    if (n < 1) return [];
    else if (n === 1) return [0];
    else if (n === 2) return [0, 1];
    else {
        let arr = [0, 1];
        for (let i = 2; i < n; i++) {
            arr.push(arr[i - 1] + arr[i - 2])
        }
        return arr;
    }
}

function fibsRec(n) {

    if (n < 1) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];
    let arr = [0, 1];

    function recursion(n) {
        if (arr[n - 1] !== undefined) {
            return arr[n - 1];
        }

        arr[n - 1] = (recursion(n - 1) + recursion(n - 2));
        return arr[n - 1];
    }

    recursion(n);

    return arr;
} 

console.log(fibsRec(8));