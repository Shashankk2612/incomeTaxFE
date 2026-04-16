import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-surcharge',
  standalone: false,
  templateUrl: './create-surcharge.html',
  styleUrl: './create-surcharge.css',
})
export class CreateSurcharge implements OnInit{
  @Input() data!: { name: string; amount: number; percentage: number };
  @Input() isEdit = false
  @Output() save = new EventEmitter<{ name: string; amount: number; percentage: number }>();
  @Output() close = new EventEmitter<void>();

  form!: FormGroup;

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      name: [this.data?.name || '', [Validators.required, Validators.minLength(3)]],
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
