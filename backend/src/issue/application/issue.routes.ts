import {Request, Response, Router} from "express";
import {IssueController} from "@/issue/infrastructure/primary/issue.controller";
import {IssueService} from "@/issue/domain/issue.service";
import {IssueRepository} from "@/issue/domain/issue.repository";
import {InMemoryIssueRepository} from "@/issue/infrastructure/secondary/in-memory-issue.repository";

const router = Router();

// Injection de dépendances
const issueRepository: IssueRepository = new InMemoryIssueRepository();
const issueService: IssueService = new IssueService(issueRepository);
const issueController: IssueController = new IssueController(issueService);

// Routes
router.get('/issues', (req: Request, res: Response) => issueController.getAll(req, res));
router.get('/issues/:id', (req: Request, res: Response) => issueController.getIssueById(req, res));
router.put('/issues/:id', (req: Request, res: Response) => issueController.update(req, res));
router.delete('/issues/:id', (req: Request, res: Response) => issueController.delete(req, res));
router.post('/issues', (req: Request, res: Response) => issueController.create(req, res));

export { router as issueRoutes };
