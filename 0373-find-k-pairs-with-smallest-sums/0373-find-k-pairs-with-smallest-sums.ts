function kSmallestPairs(nums1: number[], nums2: number[], k: number): number[][] {
    const result: number[][] = [];
    const heap: [number, number, number][] = [];

    const push = (item: [number, number, number]): void => {
        heap.push(item);
        let i = heap.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heap[p][0] <= heap[i][0]) break;
            const tmp = heap[p];
            heap[p] = heap[i];
            heap[i] = tmp;
            i = p;
        }
    };

    const pop = (): [number, number, number] => {
        const top = heap[0];
        const last = heap.pop()!;
        if (heap.length > 0) {
            heap[0] = last;
            let i = 0;
            const n = heap.length;
            while (true) {
                let s = i;
                const l = (i << 1) + 1;
                const r = (i << 1) + 2;
                if (l < n && heap[l][0] < heap[s][0]) s = l;
                if (r < n && heap[r][0] < heap[s][0]) s = r;
                if (s === i) break;
                const tmp = heap[i];
                heap[i] = heap[s];
                heap[s] = tmp;
                i = s;
            }
        }
        return top;
    };

    const n1 = Math.min(nums1.length, k);
    for (let i = 0; i < n1; i++) {
        push([nums1[i] + nums2[0], i, 0]);
    }

    while (heap.length > 0 && result.length < k) {
        const [, i, j] = pop();
        result.push([nums1[i], nums2[j]]);

        if (j + 1 < nums2.length) {
            push([nums1[i] + nums2[j + 1], i, j + 1]);
        }
    }

    return result;
}