function printPascalsTriangle(n) {

    for (let i = 0; i < n; i++) {
        let row = "";
        let num = 1;

        for (let j = 0; j < n - i - 1; j++) {
            row += " ";
        }

        for (let k = 0; k <= i; k++) {
            row += num + " ";

            num = num * (i - k) / (k + 1);
        }
        console.log(row);
    }
}

printPascalsTriangle(5);