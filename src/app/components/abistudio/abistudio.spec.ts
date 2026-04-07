import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Abistudio } from './abistudio';

describe('Abistudio', () => {
  let component: Abistudio;
  let fixture: ComponentFixture<Abistudio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Abistudio],
    }).compileComponents();

    fixture = TestBed.createComponent(Abistudio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
