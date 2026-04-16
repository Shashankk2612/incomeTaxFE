import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminModuleComponent } from './admin-module-component/admin-module-component';
import { Cess } from './cess/cess';
import { Surcharge } from './surcharge/surcharge';
import { Rebate } from './rebate/rebate';
import { LatestUpdate } from './latest-update/latest-update';
import { OldIncomeTaxSlab } from './old-income-tax-slab/old-income-tax-slab';
import { NewIncomeTaxSlab } from './new-income-tax-slab/new-income-tax-slab';
import { CreateLatestUpdate } from './latest-update/create-latest-update/create-latest-update';
import { OldRebate } from './old-rebate/old-rebate';

const routes: Routes = [
  {
    path: '',
    component: AdminModuleComponent,
    children: [
      {
        path: 'cess',
        component: Cess
      },
      {
        path: 'surcharge',
        component: Surcharge
      },
      {
        path: 'rebate',
        component: Rebate
      },
      {
        path: 'old-rebate',
        component: OldRebate
      },
      {
        path: 'latest-update',
        component: LatestUpdate
      },
      {
        path: 'latest-update/create',
        component: CreateLatestUpdate
      }
      ,
      {
        path: 'latest-update/update/:id',
        component: CreateLatestUpdate
      }
      ,
      {
        path: 'old-slab',
        component: OldIncomeTaxSlab
      },
      {
        path: 'new-slab',
        component: NewIncomeTaxSlab
      },
      {
        path: '',
        component: Cess
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminModuleRoutingModule { }
