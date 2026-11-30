import { Component } from '@angular/core';

type LibraryStep = {
  readonly number: string;
  readonly title: string;
  readonly description: string;
};

@Component({
  selector: 'app-home-introduction',
  templateUrl: './home-introduction.html',
  styleUrl: './home-introduction.scss',
})
export class HomeIntroductionComponent {
  protected readonly steps: readonly LibraryStep[] = [
    {
      number: '01',
      title: 'Pick a starting point',
      description: 'Begin with a focused preset instead of an empty file.',
    },
    {
      number: '02',
      title: 'Make it fit',
      description: 'Adjust structure and style while seeing every choice take shape.',
    },
    {
      number: '03',
      title: 'Keep the useful bits',
      description: 'Copy the code that belongs in your project and carry on building.',
    },
  ];
}
