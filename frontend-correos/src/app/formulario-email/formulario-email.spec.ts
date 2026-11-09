import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormularioEmailComponent } from './formulario-email.component';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('FormularioEmailComponent', () => {
  let component: FormularioEmailComponent;
  let fixture: ComponentFixture<FormularioEmailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioEmailComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioEmailComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('debe crearse correctamente', () => {
    expect(component).toBeTruthy();
  });
});