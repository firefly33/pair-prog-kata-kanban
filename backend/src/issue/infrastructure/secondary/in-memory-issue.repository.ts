import {Issue} from "@/issue/domain/Issue";
import {IssueRepository} from "@/issue/domain/issue.repository";

export class InMemoryIssueRepository implements IssueRepository {

    private readonly issues = new Map<string, Issue>();
    private idCounter: number = -1;

    constructor(){
        this.issues.set('1', new Issue('1','My super feature 1', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In blandit hendrerit odio, eget hendrerit arcu tempus vel', 'DONE'))
        this.issues.set('2', new Issue('2','My super feature 2', 'Etiam et nulla ante. Ut pulvinar lorem lectus, eget condimentum velit aliquam in.', 'DONE'))
        this.issues.set('3', new Issue('3','My super feature 3', 'Etiam et nulla ante. Ut pulvinar lorem lectus, eget condimentum velit aliquam in.', 'DONE'))
        this.issues.set('4', new Issue('4','My super feature 4', 'Etiam et nulla ante. Ut pulvinar lorem lectus, eget condimentum velit aliquam in.', 'DOING'))
        this.issues.set('5', new Issue('5','My super feature 5', 'Etiam et nulla ante. Ut pulvinar lorem lectus, eget condimentum velit aliquam in.', 'DOING'))
        this.issues.set('6', new Issue('6','My super feature 6', 'Etiam et nulla ante. Ut pulvinar lorem lectus, eget condimentum velit aliquam in.', 'TODO'))
        this.issues.set('7', new Issue('7','My super feature 7', 'Etiam et nulla ante. Ut pulvinar lorem lectus, eget condimentum velit aliquam in.', 'TODO'))
        this.idCounter = this.issues.size;
    }

    nextId(): Promise<string> {
        const nextId = this.idCounter++;
        this.idCounter = nextId;
        return Promise.resolve(nextId.toString());
    }
    save(issue: Issue): Promise<void> {
        this.issues.set(issue.id,issue)
        return Promise.resolve()
    }
    findById(id: string): Promise<Issue | undefined> {
        return Promise.resolve(this.issues.get(id))
    }
    deleteById(id: string): Promise<void> {
        this.issues.delete(id)
        return Promise.resolve()
    }

    getAll(): Promise<Issue[]> {
        return Promise.resolve([...this.issues.values()]);
    }
}



