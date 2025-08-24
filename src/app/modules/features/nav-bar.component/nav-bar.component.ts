import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatOptionModule],
  templateUrl: './nav-bar.component.html',
})
export class NavBarComponent {
  @Input() searchControl!: FormControl<string>;
  @Input() order!: 'az' | 'za' | 'newest';
  @Output() orderChange = new EventEmitter<'az' | 'za' | 'newest'>();

  onOrderChange(val: 'az' | 'za' | 'newest') {
    this.orderChange.emit(val);
  }
}
