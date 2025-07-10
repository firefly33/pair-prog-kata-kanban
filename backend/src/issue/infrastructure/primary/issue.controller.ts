import {Request, Response} from 'express';
import {IssueService} from "@/issue/domain/issue.service";
import {config} from '@/shared/config/config';
import {Issue} from "@/issue/domain/Issue";
import {CreateIssueDto} from "@/issue/infrastructure/primary/create-issue.dto";
import {UnknownIssueException} from "@/issue/domain/issue.exception";


export class IssueController {

    constructor(private readonly service: IssueService) {
    }

    async getAll(req: Request, res: Response): Promise<void> {
        const issues = await this.service.getAll();
        res.json({
            issues
        });
    }


    async create(req: Request, res: Response): Promise<void> {

        const issueDto: CreateIssueDto = req.body;

        const issue = await this.service.create(issueDto.title, issueDto.description);

        res.status(201).header("Location", `http://localhost:${config.port}${config.apiPrefix}/issues/${issue.id}`);

    }

    async update(req: Request, res: Response): Promise<void> {
      const issue: Issue = req.body;

      try {
        await this.service.update(issue);
        res.status(200)
      } catch (error) {
        if(error instanceof UnknownIssueException) {
          res.status(404).send({ error: error.message });
        }else{
          res.status(500).send({ error: 'internal error' });
        }
      }
    }

    async getIssueById(req: Request, res: Response): Promise<void> {
        const {id} = req.params;

        const issue: Issue | undefined = await this.service.getById(id);

        if (!issue) {
            res.status(404).json({
                error: 'Issue not found'
            });
            return;
        }

        res.json(issue);
    }

    async delete(req: Request, res: Response): Promise<void> {
        const {id} = req.params;

        await this.service.deleteById(id);
        res.status(204)
    }
}
