import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoadChildren } from '@angular/router';
import { LoaderService } from '../../shared/services/loader.service';

@Component({
  selector: 'app-post-entry',
  standalone: false,
  templateUrl: './post-entry.component.html',
  styleUrl: './post-entry.component.css'
})
export class PostEntryComponent {

  @Output() closed = new EventEmitter<void>();
  @Output() created = new EventEmitter<any>(); // emits newly created entry (DTO)

  visible = false; // for open animation
  form !: FormGroup;

  // hold selected files & previews
  files: File[] = [];
  previews: string[] = [];

  fuelTypes = ['PETROL', 'DIESEL'];

  constructor(private fb: FormBuilder,public loader:LoaderService) {
    this.form = this.fb.group({
      carNumberPlate: ['', [Validators.required, Validators.minLength(6)]],
      fuelQuantity: [null, [Validators.required, Validators.min(0.1)]],
      totalCost: [null, [Validators.required, Validators.min(1)]],
      fuelType: ['PETROL', Validators.required]
    });

    // start animation on first render
    setTimeout(() => (this.visible = true), 0);
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.visible = false;
    setTimeout(() => {
      document.body.style.overflow = '';
      this.closed.emit();
    }, 200);
  }

  onFilesChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files) return;

    this.files = Array.from(input.files).slice(0, 2); // keep max 2
    this.previews = [];

    for (const f of this.files) {
      const reader = new FileReader();
      reader.onload = () => this.previews.push(reader.result as string);
      reader.readAsDataURL(f);
    }
  }

  submit() {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const entryPayload = {
      carNumberPlate: this.form.value.carNumberPlate,
      fuelQuantity: this.form.value.fuelQuantity,
      totalCost: this.form.value.totalCost,
      fuelType: this.form.value.fuelType
    };

    const formData = new FormData();

    // Append entry as plain string (no Blob, no content-type)
    formData.append('entry', JSON.stringify(entryPayload));

    // Append image files
    for (const f of this.files) {
      formData.append('images', f);
    }

    this.loader.showButtonLoader();

    this.created.emit(formData);
  }

}
