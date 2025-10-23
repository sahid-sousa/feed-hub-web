export class PageResponse<T> {
  constructor(
    public content: T[],
    public page: number,
    public size: number,
    public totalElements: number,
    public totalPages: number,
    public last: boolean
  ) { }
}
