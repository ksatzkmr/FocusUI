import { Component, OnInit, signal, computed } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { UserService } from '../services/user.service';
import { User } from '../interfaces/User';

@Component({
  selector: 'app-user-list', //selector is the tag name you’d use to place this component.
  standalone: true,
  imports: [CommonModule], //Standalone: You can use this component without declaring it in an NgModule; instead you import dependencies right here (imports: [CommonModule]).
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  /*
  signal, computed come from Angular’s reactivity model.
  CommonModule brings in structural directives like *ngIf, *ngFor.
  loading, error, users, query are writable signals.
  Read them via loading(), error(), etc.
  Update them via .set(value).

  Signals are Angular’s built‑in reactive primitives for local state.
  
  Holds a value (like a variable).
  Can be read (count()) and written (count.set(1)).
  Notifies dependents (like computed or effect) when it changes.
  Triggers view updates automatically when used in templates.

  They’re designed to be:

  Deterministic: No async scheduling unless you introduce it.
  Synchronous: Reading them never requires subscription.
  Fine-grained: Only parts of the view depending on changed signals re-render.
  */

  loading = signal(false);
  error = signal<string | null>(null);
  users = signal<User[]>([]);
  query = signal('');

  filteredUsers = computed(() => { //computed recomputes whenever query() or users() changes.
    const q = this.query().trim().toLowerCase();

    if (!q)
      return this.users();

    return this.users().filter(u =>
      (u.name ?? '').toLowerCase().includes(q) || //?? (nullish coalescing) ensures .toLowerCase() won’t crash if name/emailId is null/undefined.
      (u.emailId ?? '').toLowerCase().includes(q) //?? (nullish coalescing) ensures .toLowerCase() won’t crash if name/emailId is null/undefined.
    );
  });

  constructor(private userService: UserService) { } // UserService provides getUsers() (observable) to fetch data.

  ngOnInit() {
    this.fetchUsers();
  }

  fetchUsers() {
    this.loading.set(true); //Sets loading = true, clears previous error.
    this.error.set(null);

    this.userService.getUsers().subscribe({
      next: data => {
        this.users.set(data);
        this.loading.set(false);
      },
      error: (e: Error) => {
        this.error.set(e.message);
        this.loading.set(false);
      }
    });
  }

  onSearch(e: Event) {
    const value = (e.target as HTMLInputElement).value; 
    this.query.set(value); //Updates the query signal on each input event. This triggers filteredUsers to recompute.
  }


  trackById = (_: number, item: User) => item.id; //trackBy tells Angular how to track list items between renders (better performance). Assumes User has an id.
}
