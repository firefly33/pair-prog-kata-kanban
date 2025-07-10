
export class UnknownIssueException extends Error {

  constructor(issueId: string) {
    super(`Unknown issue ${issueId}`);
  }

}
