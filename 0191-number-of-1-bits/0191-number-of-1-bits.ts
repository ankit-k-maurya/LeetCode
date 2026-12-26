function hammingWeight(n: number): number {
    let counter = 0
    for (let i = n; i > 0; i >>= 1) {
        counter += (i & 1)
    }
    return counter
};