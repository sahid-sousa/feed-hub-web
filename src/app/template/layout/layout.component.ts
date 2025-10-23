import {Component, ViewChild, OnInit} from '@angular/core';
import {LayoutProps} from './layout.props';
import {MatSidenav} from '@angular/material/sidenav';
import {ActivatedRoute, Router} from '@angular/router';
import { filter, map } from 'rxjs';
import {AuthService} from '../../services/auth.service';
@Component({
  selector: 'app-layout',
  standalone: false,
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent implements OnInit {
  currentYear = new Date().getFullYear();
  @ViewChild('sidenav') sidenav!: MatSidenav;
  isSidenavOpen = false;

  props: LayoutProps = { title: '', header: '' };

  constructor(
    private router: Router,
    private activateRouter: ActivatedRoute,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
   this.router.events.pipe(
     filter(() => this.activateRouter.firstChild !== null),
     map(() => this.getLayoutProps())
   ).subscribe((props: LayoutProps) => this.props = props);
  }

  toggleSidenav() {
    this.sidenav.toggle();
    this.isSidenavOpen = this.sidenav.opened;
  }

  logout() : void {
    this.authService.removeAuthUser()
    this.router.navigate(['/']).then();
  }

  getLayoutProps() {
    let child = this.activateRouter.firstChild;
    while (child?.firstChild) {
      child = child.firstChild;
    }
    return child?.snapshot.data as LayoutProps;
  }
}
