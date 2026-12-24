function findMaximizedCapital(  k: number, w: number, 
                                profits: number[], capital: number[]): number {

    let totalProfit = 0, maxCost = 0;

    // the idea is to maximize the profit within current capital capability
    const projects: Item[] = profits.map( (profit, idx) => {
        totalProfit += profit;
        maxCost = Math.max( maxCost, capital[idx] );
        return { profit: profit, capitalRequired: capital[idx] };
    } );

    if ( k >= projects.length && maxCost <= w )
        return w + totalProfit;

    // sort by capital required.
    projects.sort( (a,b) => a.capitalRequired - b.capitalRequired );
    
    const heap = new PriorityQueue<Item>( (a,b) => b.profit - a.profit );

    let i=0;
    while ( k > 0 ) {
        while ( i < projects.length && w >= projects[i].capitalRequired ) 
        { heap.push( projects[i] ); i++; }
        if ( !heap.size() ) break;
        const selectProject = heap.pop();
        w += selectProject.profit;
        k--;
    }

    return w;
};

interface Item {
    profit: number;
    capitalRequired: number;
}