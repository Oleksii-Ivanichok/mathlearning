import { AfterViewInit, Component, ElementRef, Input, ViewChild } from '@angular/core';
import { loadRemoteModule } from '@nx/react/mf';
import { createRoot } from 'react-dom/client';
import * as React from 'react';

@Component({
  selector: 'app-graphics',
  standalone: true,
  imports: [],
  template: '<div #container></div>'
})
export class GraphicsComponent implements AfterViewInit {
  @ViewChild('container', { static: true }) container!: ElementRef;
  @Input() task: string = ''

  ngAfterViewInit() {
    loadRemoteModule('graphics', './Module').then((m) => {
      const root = createRoot(this.container.nativeElement);
      root.render(React.createElement(m.default, {task: this.task}));
    })
  }
}
