import {Issue} from "@/issue/domain/Issue";

export interface IssueRepository{

    getAll(): Promise<Issue[]>;

    nextId(): Promise<string>;

    save(issue: Issue): Promise<void>;

    findById(id: string): Promise<Issue | undefined>;

    deleteById(id: string): Promise<void>;
}
