import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UrbanizacionListComponent } from './urbanizacion-list.component';

describe('UrbanizacionListComponent', () => {
  let component: UrbanizacionListComponent;
  let fixture: ComponentFixture<UrbanizacionListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UrbanizacionListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UrbanizacionListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
