// имитация API с задержкой, отменой и примитивной фильтрацией
export type Issue = {
    id: number;
    title: string;
    labels: string[];
    state: 'open' | 'closed';
    updatedAt: string; // ISO
};

const ALL_LABELS = ['bug','feature','docs','refactor','urgent','good-first'];
const DATA: Issue[] = Array.from({length: 137}, (_,i)=>({
    id: i+1,
    title: `Issue #${i+1} ${i%3===0?'— fix '+ALL_LABELS[i%ALL_LABELS.length]:'— improve performance'}`,
    labels: [ALL_LABELS[i%ALL_LABELS.length], ...(i%5===0?['urgent']:[])],
    state: i%4===0 ? 'closed' : 'open',
    updatedAt: new Date(Date.now() - i*3600_000).toISOString(),
}));

export async function fetchIssues(
    params: { q: string; onlyOpen: boolean; labels: string[]; page: number; pageSize: number },
    signal?: AbortSignal
): Promise<{ items: Issue[]; total: number; availableLabels: string[] }> {
    // эмуляция сети
    await new Promise((r)=>setTimeout(r, 500));
    if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');

    let filtered = DATA;
    console.log('params INSIDE', params);
    const q = params.q.trim().toLowerCase();
    if (q) filtered = filtered.filter(i => i.title.toLowerCase().includes(q));
    if (params.onlyOpen) filtered = filtered.filter(i => i.state === 'open');
    if (params.labels.length) {
        filtered = filtered.filter(i => params.labels.every(l => i.labels.includes(l)));
    }
    const total = filtered.length;
    const start = (params.page-1)*params.pageSize;
    const items = filtered.slice(start, start+params.pageSize);
    return { items, total, availableLabels: ALL_LABELS };
}
