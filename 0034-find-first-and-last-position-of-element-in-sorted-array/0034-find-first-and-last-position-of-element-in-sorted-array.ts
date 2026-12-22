function searchRange(nums: number[], target: number): number[] {
    function findFirst(nums: number[], target: number): number {
        let left = 0;
        let right = nums.length - 1;
        let first = -1;

        while (left <= right) {
            const mid = left + Math.floor((right - left) / 2);
            if (nums[mid] === target) {
                first = mid;
                right = mid - 1;
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return first;
    }

    function findLast(nums: number[], target: number): number {
        let left = 0;
        let right = nums.length - 1;
        let last = -1;

        while (left <= right) {
            const mid = left + Math.floor((right - left) / 2);
            if (nums[mid] === target) {
                last = mid;
                left = mid + 1;
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return last;
    }

    const first = findFirst(nums, target);
    const last = findLast(nums, target);
    return [first, last];
}
