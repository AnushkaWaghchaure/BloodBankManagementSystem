import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DonationStepsComponent } from './donation-steps.component';

describe('DonationStepsComponent', () => {
  let component: DonationStepsComponent;
  let fixture: ComponentFixture<DonationStepsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DonationStepsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DonationStepsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
