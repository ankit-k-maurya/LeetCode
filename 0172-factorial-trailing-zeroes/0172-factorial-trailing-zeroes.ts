function trailingZeroes(n: number): number {
     let leadingZero = 0;

    while (n >= 5) {
        n = Math.floor(n / 5);
        leadingZero += n;
    }

    return leadingZero;


};