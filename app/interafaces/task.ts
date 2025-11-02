export interface ITask {
    id: string;
    name: string;
}

export interface ITaskList {
    list: ITask[];
    count: number;
}
