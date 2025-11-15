import { Component, EventEmitter, Input, Output } from '@angular/core';
import { type User } from './user.model';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../shared/card/card.component';

@Component({
  selector: 'app-user',
  standalone: true,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
  imports: [CommonModule, CardComponent],
})
export class UserComponent {
  @Input({ required: true }) user!: User;
  @Output() selectedUser = new EventEmitter<string>(); // Emit userId as a string value\
  @Input({ required: true }) selected!: boolean;

  imagePath(): string {
    return 'users/' + this.user.avatar;
  }

  onSelectUser() {
    console.log(`hello from user component ${this.user.id}`);
    this.selectedUser.emit(this.user.id);
  }
}
