import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-old-rebate',
  standalone: false,
  templateUrl: './create-old-rebate.html',
  styleUrl: './create-old-rebate.css',
})
export class CreateOldRebate {
  @Input() data!: { name: string; amount: number; upto: number };
  @Input() isEdit = false
  @Output() save = new EventEmitter<{ name: string; amount: number; percentage: number }>();
  @Output() close = new EventEmitter<void>();

  form!: FormGroup;

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      name: [this.data?.name || '', [Validators.required, Validators.minLength(3)]],
      amount: [this.data?.amount || 0, [Validators.required, Validators.min(0)]],
      upto: [this.data?.upto || 0, [Validators.required, Validators.min(0)]]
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
