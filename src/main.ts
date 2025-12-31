// eslint-disable-next-line @typescript-eslint/no-unused-vars
import fs from 'node:fs'; // needed in main()'s eval
import assert from 'assert';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function log_no_truncate(o: object) {
    process.stdout.write(JSON.stringify(o, null, 4) + '\n');
}

// Inputs MUST be integers
function divmod(num: number, mod: number): [number, number] {
    const quotient = Math.floor(num / mod);
    const remainder = num % mod;
    return [quotient, remainder < 0 ? remainder + 100 : remainder]
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function day1(part1: boolean, data: string) {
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
            if (dial !== 0 && (passes !== 0 || new_dial_reduced === 0)) {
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

function is_silly(num: number, part1: boolean): boolean {
    assert(num > 0);
    const length = Math.floor(Math.log10(num)) + 1;
    if (part1) {
        if ((length % 2) !== 0) {
            return false;
        }
        const lower_half = num % 10 ** (length / 2);
        return num === lower_half + lower_half * 10 ** (length / 2);
    } else {
        for (let repetition_length = 1; repetition_length <= length / 2; repetition_length += 1) {
            if (length % repetition_length !== 0) {
                continue;
            }
            const n_repetitions = length / repetition_length;
            let lower_part = num % 10 ** (repetition_length);
            let repeated_num = 0;
            for (let i = 0; i < n_repetitions; i += 1) {
                repeated_num += lower_part;
                lower_part *= 10 ** repetition_length;
            }

            if (repeated_num === num) {
                return true;
            }
        }
        return false;
    }

}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function day2(part1: boolean, data: string) {
    const range_strings = data.split(",");
    const ranges = range_strings.map((rg) => rg.split("-").map(Number));

    let total = 0;
    for (const [start, end] of ranges) {
        for (let num = start; num <= end; num += 1) {
            // We could skip lots of numbers if we check just the possible front parts
            // and see if the repeated number is in the range.
            if (is_silly(num, part1)) {
                // console.log("silly: ", num);
                total += num;
            }
        }
    }

    console.log(total);
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function day3(part1: boolean, data: string) {
    const bank_strings = data.trim().split("\n");
    const banks = bank_strings.map((bank_str) => bank_str.split("").map(Number).map((val) => val));

    let total = 0;
    for (const bank of banks) {
        const length_left = part1 ? 2 : 12;
        let num = 0;
        let start = 0;
        let end = bank.length - length_left + 1;

        for (let length_left = part1 ? 2 : 12; length_left > 0; length_left -= 1) {
            let digit = 0;
            let digit_pos = 0;

            // I guess we're still just banging rocks together in JS land
            for (let i = start; i < end; i += 1) {
                if (bank[i] > digit) {
                    digit = bank[i];
                    digit_pos = i;
                }
            }
            num *= 10;
            num += digit;

            start = digit_pos + 1;
            end += 1;
        }
        total += num;
    }

    console.log(total);
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function day4(part1: boolean, data: string) {
    const grid = data.trim().split("\n").map((line) => line.split(""));

    // const accessible = grid.map((row) => row.map((val) => false));

    const width = grid[0].length
    const height = grid.length;


    function neighbor_positions(x: number, y: number): [number, number][] {
        const neighbors: [number, number][] = []
        // nx = neighbor x / y
        for (const nx of [x - 1, x, x + 1]) {
            for (const ny of [y - 1, y, y + 1]) {
                if (!(nx === x && ny === y) && (0 <= nx) && (nx < width) && 0 <= ny && ny < height) {
                    neighbors.push([nx, ny])
                }
            }
        }
        return neighbors;
    }

    let n_accessible = 0;
    let last_n_accessible;
    do {
        last_n_accessible = n_accessible;
        for (let y = 0; y < height; y += 1) {
            for (let x = 0; x < width; x += 1) {
                if (grid[y][x] !== "@") {
                    continue;
                }

                // console.log(x, y);

                let n_rolls_adjacent = 0;
                const neighbors = neighbor_positions(x, y);
                // console.log(neighbors);
                for (const [nx, ny] of neighbors) {
                    // console.log(nx, ny);
                    if (grid[ny][nx] === "@") {
                        n_rolls_adjacent += 1;
                    }
                }

                if (n_rolls_adjacent < 4) {
                    n_accessible += 1;
                    if (!part1) {
                        // remove roll
                        // In example this happens only once all accessible rolls
                        // are detected, but when it happens repeatedly until all are
                        // gone, then there's no difference.
                        grid[y][x] = ".";
                    }
                }

                // console.log(y, x, n_rolls_adjacent);
            }
        }

    } while (!part1 && last_n_accessible != n_accessible)

    console.log(n_accessible);
}

function clamp_ordering(ordering: number): number {
    return Math.min(1, Math.max(-1, ordering));
}

class Range {
    readonly start: number;
    readonly end: number;

    constructor(start: number, end: number) {
        this.start = start;
        this.end = end;
    }

    overlaps(other: Range): boolean {
        return this.contains(other.start) || this.contains(other.end) || other.contains(this.start) || other.contains(this.end);
    }


    contains(num: number): boolean {
        return this.start <= num && num <= this.end;
    }

    _merge(other: Range): Range {
        // assert(this.overlaps(other));
        return new Range(Math.min(this.start, other.start), Math.max(this.end, other.end));
    }

    try_merge(other: Range): Range | null {
        if (!this.overlaps(other)) {
            return null;
        }
        return this._merge(other);
    }

    // returns 1 if self is greater, 0 if equal, -1 otherwise for Array.sort().
    compare(other: Range): number {
        const start_ordering = clamp_ordering(this.start - other.start);
        const end_ordering = clamp_ordering(this.end - other.end);

        // lexicographical ordering
        if (start_ordering == 0) {
            return end_ordering;
        }
        return start_ordering;
    }
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function day5(part1: boolean, data: string) {
    const [range_strs, ingredienst_strs] = data.trim().split("\n\n");
    const ranges = range_strs.trim().split("\n").map((rg) => {
        const [start, end] = rg.trim().split("-").map(Number);
        return new Range(start, end);
    });
    ranges.sort((a, b) => a.compare(b));
    const ingredients = ingredienst_strs.split("\n").map(Number);

    // merge overlapping ranges
    const merged_ranges = [];
    let last_range = ranges[0];
    for (const rg of ranges.slice(1)) {
        const merged_rg = last_range.try_merge(rg);
        if (merged_rg !== null) {
            last_range = merged_rg;
        } else {
            merged_ranges.push(last_range);
            last_range = rg;
        };
    }
    merged_ranges.push(last_range);

    if (part1) {
        // can't be bothered to implement binary search in JS
        let n_fresh = 0;
        for (const ingredient of ingredients) {
            if (merged_ranges.some((range) => range.contains(ingredient))) {
                n_fresh += 1;
            }
        }

        console.log(n_fresh);
    } else {
        let n_fresh_ids = 0;
        for (const range of merged_ranges) {
            // non-overlapping by construction
            n_fresh_ids += range.end - range.start + 1;
        }
        console.log(n_fresh_ids);
    }
}

function day6(part1: boolean, data: string) {
    const grid = data.trim().split("\n").map((row) => row.trim().split(/\s+/));
    const ops = grid[grid.length - 1];
    const nums = grid.slice(0, grid.length - 1).map((row) => row.map(Number));

    // const height = grid.length;
    const width = grid[0].length;
    // source: https://stackoverflow.com/questions/17428587/transposing-a-2d-array-in-javascript
    const transposed_nums = nums[0].map((_, col) => nums.map(row => row[col]));

    let total = 0;
    for (let col = 0; col < width; col += 1) {
        const op = ops[col] === "*" ? (a: number, b: number) => a * b : (a: number, b: number) => a + b;
        const col_solution = transposed_nums[col].reduce(op);
        total += col_solution;
    }

    console.log(total);
}

class CliArgException extends Error {
};

function assert_cli(condition: boolean) {
    if (!condition) {
        throw new CliArgException();
    }
}

function main() {
    try {
        assert_cli(process.argv.length >= 4 && process.argv.length <= 5);
        // first 2 args are bin.js and then the file itself
        const day = Number(process.argv[2]);
        const part = Number(process.argv[3]);
        const is_test = process.argv[4] === "test";
        assert_cli(part === 1 || part === 2);
        const part1 = part === 1;

        const test_part = is_test ? "_test" : ""
        const data_path = `src/day${day}${test_part}_input.txt`;
        eval(`day${day}(${part1}, fs.readFileSync("${data_path}", "utf8"))`);
    } catch (err) {
        if (typeof err === CliArgException.name) {
            console.log("Usage: npx ts-node src/main.ts DAY_NR [PART: 1 | 2] [test]")
            return;
        };
        throw err;
    }
}

main()