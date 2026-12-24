import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { BibleService } from '../bible.service';
import { BibleComponent } from './bible.component';

describe('BibleComponent', () => {
  it('should create and group books for the book selector', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const service = TestBed.inject(BibleService);
    spyOn(service, 'fetchBooks').and.resolveTo([
      { bookId: 1, bookName: 'Genesis', subcategory: 'Old Testament' }
    ]);
    spyOn(service, 'fetchChapters').and.resolveTo([]);
    spyOn(service, 'fetchVerses').and.resolveTo([]);
    spyOn(service, 'fetchSearchVerses').and.resolveTo([]);

    const fixture = TestBed.createComponent(BibleComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.componentInstance.dataBooksGrouped[0].value).toBe('Old Testament');
  });
});
