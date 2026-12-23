function findMedianSortedArrays(nums1: number[], nums2: number[]): number {
    const n1 = nums1.length;
    const n2 = nums2.length;

    // Ensure nums1 is the smaller array for simplicity
    if (n1 > n2) {
        return findMedianSortedArrays(nums2, nums1);
    }

    const n = n1 + n2;
    const left = Math.floor((n1 + n2 + 1) / 2); // Calculate the left partition size
    let low = 0;
    let high = n1;

    while (low <= high) {
        const mid1 = (low + high) >> 1; // Calculate mid index for nums1
        const mid2 = left - mid1; // Calculate mid index for nums2

        let l1 = -Infinity;
        let l2 = -Infinity;
        let r1 = Infinity;
        let r2 = Infinity;

        // Determine values of l1, l2, r1, and r2
        if (mid1 < n1) {
            r1 = nums1[mid1];
        }
        if (mid2 < n2) {
            r2 = nums2[mid2];
        }
        if (mid1 - 1 >= 0) {
            l1 = nums1[mid1 - 1];
        }
        if (mid2 - 1 >= 0) {
            l2 = nums2[mid2 - 1];
        }

        if (l1 <= r2 && l2 <= r1) {
            // The partition is correct, we found the median
            if (n % 2 === 1) {
                return Math.max(l1, l2);
            } else {
                return (Math.max(l1, l2) + Math.min(r1, r2)) / 2;
            }
        } else if (l1 > r2) {
            // Move towards the left side of nums1
            high = mid1 - 1;
        } else {
            // Move towards the right side of nums1
            low = mid1 + 1;
        }
    }

    return 0; // If the code reaches here, the input arrays were not sorted.
}
