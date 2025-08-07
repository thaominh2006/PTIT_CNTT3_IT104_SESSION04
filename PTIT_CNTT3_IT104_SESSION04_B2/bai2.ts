let scores: number[] = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3];
function printAvg(scores: number[]): number {
    let total = 0;
    for (let score of scores) {
        total += score;
    }
    return parseFloat((total / scores.length).toFixed(2));
}
console.log("Diem trung binh mon la: " + printAvg(scores));