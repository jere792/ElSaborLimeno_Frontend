import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OblivionPassword } from './oblivion-password';

describe('OblivionPassword', () => {
  let component: OblivionPassword;
  let fixture: ComponentFixture<OblivionPassword>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OblivionPassword]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OblivionPassword);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
