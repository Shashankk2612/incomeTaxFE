import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-new-slab',
  standalone: false,
  templateUrl: './create-new-slab.html',
  styleUrl: './create-new-slab.css',
})
export class CreateNewSlab {
  @Input() data!: { amount: number; percentage: number };
  @Input() isEdit = false
  @Output() save = new EventEmitter<{ amount: number; percentage: number }>();
  @Output() close = new EventEmitter<void>();

  form!: FormGroup;

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      amount: [this.data?.amount || 0, [Validators.required, Validators.min(0)]],
      percentage: [this.data?.percentage || 0, [Validators.required, Validators.min(0), Validators.max(100)]]
    });
  }

  get f() {
    return this.form.controls;
  }

  onSave() {
    if (this.form.invalid) return;
    this.save.emit(this.form.value);
  }

  onClose() {
    this.close.emit();
  }
}
