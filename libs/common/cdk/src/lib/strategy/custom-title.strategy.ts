import { inject, Injectable } from '@angular/core';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { ENVIRONMENT_PROVIDER } from '@sitedev/core/environments';

@Injectable({
  providedIn: 'root'
})
export class CustomTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private environmentProvider = inject(ENVIRONMENT_PROVIDER);

  override updateTitle(routerState: RouterStateSnapshot) {
    const title = this.buildTitle(routerState);
    if (title !== undefined) {
      this.title.setTitle(`${this.environmentProvider.title} | ${title}`);
    }
  }
}
