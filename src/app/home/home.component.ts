import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

// Services
import { BibleService } from "@app/bible.service";

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  constructor(
    private bibleService: BibleService,
  ) { }

  ngOnInit() {
    // set active class in navbar
    setTimeout(() => {
      this.bibleService.homeSelected$.emit(true);
    });
  }

}
