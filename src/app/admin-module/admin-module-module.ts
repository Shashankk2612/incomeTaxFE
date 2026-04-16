import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminModuleRoutingModule } from './admin-module-routing-module';
import { Cess } from './cess/cess';
import { AdminModuleComponent } from './admin-module-component/admin-module-component';
import { Sidebar } from './sidebar/sidebar';
import { Surcharge } from './surcharge/surcharge';
import { Rebate } from './rebate/rebate';
import { OldIncomeTaxSlab } from './old-income-tax-slab/old-income-tax-slab';
import { NewIncomeTaxSlab } from './new-income-tax-slab/new-income-tax-slab';
import { LatestUpdate } from './latest-update/latest-update';
import { HttpClientModule } from '@angular/common/http';
import { CreateCess } from './cess/create-cess/create-cess';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ConfirmationDialog } from './confirmation-dialog/confirmation-dialog';
import { CreateSurcharge } from './surcharge/create-surcharge/create-surcharge';
import { CreateRebate } from './rebate/create-rebate/create-rebate';
import { CreateOldSlab } from './old-income-tax-slab/create-old-slab/create-old-slab';
import { CreateNewSlab } from './new-income-tax-slab/create-new-slab/create-new-slab';
import { CreateLatestUpdate } from './latest-update/create-latest-update/create-latest-update';
import { TextEditor } from './text-editor/text-editor';
import { OldRebate } from './old-rebate/old-rebate';
import { CreateOldRebate } from './old-rebate/create-old-rebate/create-old-rebate';
import { LOCALE_ID } from '@angular/core';
@NgModule({
  declarations: [
    AdminModuleComponent,
    Cess,
    Surcharge,
    Rebate,
    OldIncomeTaxSlab,
    NewIncomeTaxSlab,
    LatestUpdate,
    CreateCess,
    CreateSurcharge,
    CreateRebate,
    CreateOldSlab,
    CreateNewSlab,
    CreateLatestUpdate,
    TextEditor,
    OldRebate,
    CreateOldRebate
  ],
  imports: [
    CommonModule,
    AdminModuleRoutingModule,
    Sidebar,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    ConfirmationDialog
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [
    { provide: LOCALE_ID, useValue: 'en-IN' }
  ]
})
export class AdminModuleModule { }
