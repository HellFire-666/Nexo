import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { BarrosPageRoutingModule } from './barros-routing.module';

import { BarrosPage } from './barros.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BarrosPageRoutingModule
  ],
  declarations: [BarrosPage]
})
export class BarrosPageModule {}
