import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { {Module}HomeComponent } from './{module}-home.component';

describe('{Module}HomeComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        {Module}HomeComponent,
        TranslocoTestingModule.forRoot({ langs: { fr: {}, en: {} } }),
      ],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
  });

  it('creates the component', () => {
    const fixture = TestBed.createComponent({Module}HomeComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
