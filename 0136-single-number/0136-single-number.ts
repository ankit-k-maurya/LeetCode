function singleNumber(nums: number[]): number {
    // Intuition: pairs cancel with XOR, the single one remains
    let r = 0;
    for (const c of nums) {
        r ^= c;
    }
    return r;
};