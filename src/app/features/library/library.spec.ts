import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { LibraryPageComponent } from './library';

describe('LibraryPageComponent', () => {
  let component: LibraryPageComponent;
  let fixture: ComponentFixture<LibraryPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LibraryPageComponent],
      providers: [provideRouter(routes)],
    }).compileComponents();

    fixture = TestBed.createComponent(LibraryPageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('filters components from the search field', () => {
    fixture.detectChanges();

    const searchField = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    searchField.value = 'header';
    searchField.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const cards = fixture.nativeElement.querySelectorAll('.component-card');
    expect(cards).toHaveLength(1);
    expect(cards[0].textContent).toContain('Minimal header');
  });
});
