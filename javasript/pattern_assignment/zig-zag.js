function printZigZag(n) {
    let cols = 3 * n;
    for (let i = 0; i < n; i++) {
        let row = "";

        for (let j = 0; j < cols; j++) {

            let position = Math.abs((j % (2 * n - 2)) - (n - 2));

            if (i === position) {
                row += "* ";
            } else {
                row += "  ";
            }
        }
        console.log(row);
    }
}
printZigZag(5);