import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChangelogEntry } from './changelog-entry';

describe('ChangelogEntry', () => {
  let component: ChangelogEntry;
  let fixture: ComponentFixture<ChangelogEntry>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChangelogEntry],
    }).compileComponents();

    fixture = TestBed.createComponent(ChangelogEntry);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
