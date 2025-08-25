import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ItemService, LostFoundItem } from '../../services/item.service';
import { AuthService } from '../../services/auth.service';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-add-item',
  templateUrl: './add-item.page.html',
  styleUrls: ['./add-item.page.scss'],
})
export class AddItemPage {
  title = '';
  description = '';
  type: 'lost' | 'found' = 'lost';
  photo: string | null = null;

  constructor(
    private itemService: ItemService,
    private authService: AuthService,
    private router: Router
  ) {}

  async takePhoto() {
    const image = await Camera.getPhoto({
      quality: 70,
      resultType: CameraResultType.DataUrl,
      source: CameraSource.Camera
    });
    this.photo = image.dataUrl!;
  }

  async saveItem() {
    const user = await this.authService.getUser().toPromise();
    if (!user) {
      alert('You must be logged in to add items.');
      return;
    }

    const item: LostFoundItem = {
      title: this.title,
      description: this.description,
      type: this.type,
      date: new Date(),
      userId: user.uid
    };

    if (this.photo) {
      (item as any).photo = this.photo; // add photo property
    }

    try {
      await this.itemService.addItem(item);
      alert('Item added!');
      this.router.navigateByUrl('/home', { replaceUrl: true });
    } catch (error: any) {
      alert(error.message || error);
    }
  }
}


