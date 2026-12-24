function findMaximizedCapital(
    k: number,
    w: number,
    profits: number[],
    capital: number[]
): number {
    // Pass <number> so enqueue/dequeue know each item is a number
    const queue = new MaxPriorityQueue<number>();

    const combinedData: number[][] = capital.map((item, idx) => [item, profits[idx]]);
    combinedData.sort((a, b) => a[0] - b[0]);

    let currentCapital: number = w;
    let currentIdx: number = 0;

    while (k > 0) {
        while (
            currentIdx < combinedData.length &&
            combinedData[currentIdx][0] <= currentCapital
        ) {
            const [, profit] = combinedData[currentIdx];
            queue.enqueue(profit);
            currentIdx += 1;
        }

        if (queue.isEmpty()) {
            return currentCapital;
        }

        // In v6, dequeue() returns the value directly (number | null)
        const bestProfit = queue.dequeue();
        if (bestProfit === null) {
            return currentCapital;
        }

        currentCapital += bestProfit;
        k -= 1;
    }

    return currentCapital;
}
