import fs from 'node:fs';

function day1() {
    const data = fs.readFileSync("src/day1_input.txt", "utf8");
    const lines = data.split("\n");
    let dial = 50;

    let n_zero = 0;
    for (const line of lines) {
        const is_left = line[0] === "L";
        const number = Number(line.slice(1));
        dial = dial + (is_left ? -number : number);
        dial = ((dial % 100) + 100) % 100;
        // console.log(dial);
        if (dial === 0) {
            n_zero += 1;
        }
    }

    console.log(n_zero);
}

day1()