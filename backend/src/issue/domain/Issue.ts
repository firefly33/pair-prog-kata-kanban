import {IssueStatus} from "@/issue/domain/IssueStatus";

export class Issue {
    readonly id: string;
    readonly title: string;
    readonly description: string;
    readonly status: IssueStatus;

    constructor(id: string, title: string, description: string, status: IssueStatus) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.status = status;
    }
}
