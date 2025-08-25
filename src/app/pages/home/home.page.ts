import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ItemService, LostFoundItem } from '../../services/item.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {
  items: LostFoundItem[] = [];

  constructor(
    private itemService: ItemService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.itemService.getItems().subscribe(data => {
      this.items = data;
    });
  }

  async logout() {
    await this.authService.logout();
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }

  async deleteItem(id?: string) {
    if (!id) return;
    const confirmDelete = confirm('Are you sure you want to delete this item?');
    if (confirmDelete) {
      await this.itemService.deleteItem(id);
    }
  }
}



