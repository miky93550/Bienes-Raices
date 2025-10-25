import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UrbanizacionFormComponent } from './urbanizacion-form.component';

describe('UrbanizacionFormComponent', () => {
  let component: UrbanizacionFormComponent;
  let fixture: ComponentFixture<UrbanizacionFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UrbanizacionFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UrbanizacionFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
