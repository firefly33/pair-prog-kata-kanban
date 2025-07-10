export type IssueStatus = 'TODO' | 'DOING' | 'DONE';


export const IssueStatuses: IssueStatus[] = [
    'TODO','DOING' , 'DONE'
] as const;
