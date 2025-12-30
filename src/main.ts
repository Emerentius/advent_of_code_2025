import fs from 'node:fs';
import assert from 'assert';

// Inputs MUST be integers
function divmod(num: number, mod: number): [number, number] {
    const quotient = Math.floor(num / mod);
    const remainder = num % mod;
    return [quotient, remainder < 0 ? remainder + 100 : remainder]
}

function day1(part1: boolean) {
    const data = fs.readFileSync("src/day1_input.txt", "utf8");
    const lines = data.split("\n");
    let dial = 50;

    let n_zero = 0;
    for (const line of lines) {
        const is_left = line[0] === "L";
        const number = Number(line.slice(1));
        const number_reduced = number % 100;
        const new_dial = dial + (is_left ? -number_reduced : number_reduced);
        if (part1) {
            // dial = ((dial % 100) + 100) % 100;
            [, dial] = divmod(new_dial, 100);
            if (dial === 0) {
                n_zero += 1;
            }
        } else {
            // Separating multi-rotations + one less than full rotation.
            // The partial rotation only adds a value if it doesn't start
            // on 0 and goes over 0 or it ends on 0.
            const full_rotations = Math.floor(number / 100);
            n_zero += full_rotations;
            const [passes, new_dial_reduced] = divmod(new_dial, 100);
            if (dial != 0 && (passes != 0 || new_dial_reduced === 0)) {
                n_zero += 1;
            }
            dial = new_dial_reduced;
        }
        // `line` is not printed on any line but the last???
        // console.log(line, dial, n_zero);

        // console.log(line);
        // console.log(dial, n_zero);

    }

    console.log(n_zero);
}

function is_silly(num: number): boolean {
    assert(num > 0);
    const length = Math.floor(Math.log10(num)) + 1;
    if ((length % 2) != 0) {
        return false;
    }
    const lower_half = num % 10 ** (length / 2);
    return num === lower_half + lower_half * 10 ** (length / 2);

}

function day2(part1: boolean) {
    const data = fs.readFileSync("src/day2_input.txt", "utf8");
    const range_strings = data.split(",");
    const ranges = range_strings.map((rg) => rg.split("-").map(Number));

    let total = 0;
    for (const [start, end] of ranges) {
        for (let num = start; num <= end; num += 1) {
            // We could skip lots of numbers if we check just the possible front parts
            // and see if the repeated number is in the range.
            if (is_silly(num)) {
                // console.log("silly: ", num);
                total += num;
            }
        }
    }

    console.log(total);
}

day2(true)