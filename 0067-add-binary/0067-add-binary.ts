function addBinary(a: string, b: string): string {
let NumA : bigint = BigInt('0b'+a)
let NumB :bigint  = BigInt('0b'+b)
let sum : bigint   = (NumA) + (NumB) 
return sum.toString(2)

};