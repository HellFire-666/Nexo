import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BarrosPage } from './barros.page';

describe('BarrosPage', () => {
  let component: BarrosPage;
  let fixture: ComponentFixture<BarrosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BarrosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
