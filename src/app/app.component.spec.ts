import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the site title in the app bar', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h3').textContent).toContain('Xinthose');
  });

  it('should show the Bible and About navigation buttons', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const appBar: HTMLElement = fixture.nativeElement.querySelector('kendo-appbar');
    const labels = Array.from(appBar.querySelectorAll('button'), button => button.textContent.trim());
    expect(labels).toEqual(['Bible', 'About']);
  });
});
