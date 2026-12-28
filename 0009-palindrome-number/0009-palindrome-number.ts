function isPalindrome(x: number): boolean {
    let nbr: number = 0;

    if (x < 0)
        return false;
    for (let i = x; Math.trunc(i) > 0; i /= 10) {
        nbr *= 10;
        nbr += Math.trunc(i % 10);
    }
    return (x === nbr);
};