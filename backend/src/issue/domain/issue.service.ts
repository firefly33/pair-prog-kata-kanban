import {IssueRepository} from "@/issue/domain/issue.repository";
import {Issue} from "@/issue/domain/Issue";
import {UnknownIssueException} from "@/issue/domain/issue.exception";

export class IssueService {

    constructor(private readonly issueRepository: IssueRepository) {
    }

    async getAll(): Promise<Issue[]> {
        return this.issueRepository.getAll();
    }

    async create(title: string, description: string): Promise<Issue> {
        const nextId = await this.issueRepository.nextId();
        const issue = new Issue(nextId,title,description,'TODO');
        await this.issueRepository.save(issue);
        return issue;
    }

    async getById(id: string): Promise<Issue | undefined> {
        return this.issueRepository.findById(id);
    }

    async deleteById(id: string): Promise<void> {
        await this.issueRepository.deleteById(id)
    }

  async update(issue: Issue): Promise<void> {
      const existingIssue = await this.issueRepository.findById(issue.id);
      if (!existingIssue) {
        throw new UnknownIssueException(issue.id)
      }

      await this.issueRepository.save(issue);

  }
}
