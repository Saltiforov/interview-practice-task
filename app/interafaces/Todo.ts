enum stateStatus {
    OPEN = 'open',
    CLOSED = 'closed'
}

export interface ITodoListItem {
    title: string;
    labels: string;
    state: stateStatus;
    updatedAt: Date;
    createdAt: Date;
}

export interface ITodoList {
    items: ITodoListItem[];
    count: number;
}


export interface IIssue {
    id: number;
    title: string;
    labels: string[];
    state: 'open' | 'closed';
    updatedAt: string;
}
