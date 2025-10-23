import {Component, OnInit, ViewChild} from '@angular/core';
import {FeedbacksService} from '../../services/feedbacks.service';
import {MatTableDataSource} from '@angular/material/table';
import {MatPaginator, PageEvent} from '@angular/material/paginator';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';

@Component({
  selector: 'app-feedback',
  standalone: false,
  templateUrl: './feedback.component.html',
  styleUrl: './feedback.component.scss'
})
export class FeedbackComponent implements OnInit {

  displayedColumns: string[] = ['id', 'title', 'description', 'category', 'options'];
  dataSource = new MatTableDataSource<any>([]);
  totalElements = 0;
  pageSize = 10;
  pageIndex = 0;
  filterForm: FormGroup;

  @ViewChild(MatPaginator) paginator!: MatPaginator;


  constructor(
    private feedbacksService: FeedbacksService,
    private formBuilder: FormBuilder,
    private router: Router
  ) {
    this.filterForm = this.formBuilder.group({
      title: [''],
      category: [''],
      description: [''],
      status: ['']
    });
  }

  ngOnInit(): void {
    this.getFeedbacks();
  }

  getFeedbacks(page: number = this.pageIndex, size: number = this.pageSize) : void {
    const filters = this.filterForm.value;
    this.feedbacksService.getFeedbacks(page, size, filters).subscribe({
      next: (results): void => {
        this.dataSource.data = results.content ?? [];
        this.totalElements = results.totalElements;
        this.pageSize = results.size;
        this.pageIndex = results.number;
      },
      error: (err): void => {
        console.error('Falha ao recuperar feedbacks!', err)
      }
    });
  }

  onPageChange(event: PageEvent): void {
    this.getFeedbacks(event.pageIndex, event.pageSize);
  }

  onFilterChange(): void {
    this.pageIndex = 0;
    this.getFeedbacks(0, this.pageSize);
  }

  show(id: number): void {
    this.router.navigate(['/pages/feedbacks/show', id]).then(success => {
      if (success) {
        console.log(`Navegação para feedback ${id} bem-sucedida.`);
      } else {
        console.error(`Falha ao navegar para feedback ${id}.`);
      }
    });
  }

  edit(id: number): void {
    console.log('edit ', id);
  }

  clearFilter(): void {
    this.filterForm.reset();
    this.onFilterChange()
  }

}
