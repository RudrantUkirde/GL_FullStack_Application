import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { CustomerEntry } from '../../models/customerEntry.model';
import { UserService } from '../userServie/user.service';
import { SnackbarService } from '../../shared/services/snackbar.service';
import { StorageService } from '../../Storage/storage.service';
import { Router } from '@angular/router';
import { LoaderService } from '../../shared/services/loader.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-user-dashboard',
  standalone: false,
  templateUrl: './user-dashboard.component.html',
  styleUrl: './user-dashboard.component.css'
})
export class UserDashboardComponent {

  entries: any[] = [];
  filteredEntries: any[] = [];

  // ui state
  search = '';
  sortBy: 'Latest' | 'Oldest' = 'Latest';

  // paging (infinite scroll)
  page = 0;
  size = 9;
  totalPages = 0;
  loading = false;
  allLoaded = false;

  // modals
  selectedEntry: any = null;   // for details modal
  creatingEntry = false;       // for post-entry modal

  constructor(
    private userService: UserService,
    private loader:LoaderService,
    private snackbarService:SnackbarService,
    private router:Router
  ) {}

  ngOnInit(): void {
    this.loadEntries();
  }

  // ===== loader for infinite scroll =====
  loadEntries() {
    if (this.loading || this.allLoaded) return;
    this.loading = true;

    this.userService.getPagedEntries(this.page, this.size)
      .subscribe({
        next: (res) => {
          const incoming = (res?.content ?? []).filter(Boolean);
          // Server already returns DESC by entryDateTime across pages → append
          this.entries = [...this.entries, ...incoming];

          this.totalPages = res?.totalPages ?? this.totalPages;
          this.page++;
          this.allLoaded = this.page >= this.totalPages;
          this.loading = false;

          this.applyFilterAndSort();
        },
        error: _ => { this.loading = false; }
      });
  }

  onScroll() {
    this.loadEntries();
  }

  // ===== search/sort =====
  onSearchChange() {
    this.applyFilterAndSort();
  }

  onSortChange(e: Event) {
    this.sortBy = (e.target as HTMLSelectElement).value as 'Latest' | 'Oldest';
    this.applyFilterAndSort();
  }

  clearSearch() {
    this.search = '';
    this.applyFilterAndSort();
  }

  applyFilterAndSort() {
    let list = [...this.entries];

    if (this.search.trim()) {
      const q = this.search.toLowerCase();
      // Filter but DO NOT sort when Latest (preserve server order)
      list = list.filter(e =>
        e?.carNumberPlate?.toLowerCase().includes(q) ||
        e?.username?.toLowerCase().includes(q)
      );
    }

    if (this.sortBy === 'Oldest') {
      // Only for Oldest do we sort ASC by date
      const toMs = (d: any) => (d ? new Date(d).getTime() : 0);
      list = [...list].sort((a, b) => {
        const da = toMs(a?.entryDateTime);
        const db = toMs(b?.entryDateTime);
        return da - db; // ascending
      });
      // For Latest, leave list as-is (server order = newest first)
    }

    this.filteredEntries = list;
  }

  trackById(index: number, item: any) {
    return item?.id ?? `${item?.carNumberPlate}-${item?.entryDateTime ?? index}`;
  }

  // ===== details modal =====
  openDetails(entry: any) {
    this.selectedEntry = entry;
  }
  closeDetails() {
    this.selectedEntry = null;
  }

  // ===== create (post-entry) modal =====
  openCreateEntry() {
    this.creatingEntry = true;
  }

  // formData comes from <app-post-entry> (it emits FormData)
  submitNewEntry(formData: FormData) {
    this.userService.postNewEntry(formData).subscribe({
      next: (res) => {
        if (res.status === 201) {
          this.creatingEntry = false;
          // Optional snackbar: this.snackbarService.success('Entry created');
          this.snackbarService.show('Entry Successful!!','success');

          // Hard refresh page 0 → because server DESC makes newest appear immediately
          this.page = 0;
          this.totalPages = 0;
          this.allLoaded = false;
          this.entries = [];
          this.filteredEntries = [];
          this.loadEntries();

          // Make sure we can scroll and are at the top
          setTimeout(() => window.scrollTo({ top: 0 }), 0);
        }
      },
      error: (err) => {
        // this.snackbarService.error('Failed to create entry');
        console.error('createEntry failed:', err);
        this.snackbarService.show('Entry failed!!','error');
      }
    });
  }
  
}
