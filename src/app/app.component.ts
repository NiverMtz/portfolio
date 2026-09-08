import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs/operators';
import { TranslateService } from '@ngx-translate/core';
import { SeoData, SeoService } from './core/seo/seo.service';

const DEFAULT_SEO: SeoData = {
  title: 'Niver Martínez — Full Stack LLM Developer & Software Engineer',
  description:
    'Portafolio de Niver Martínez, Full Stack LLM Developer y Software Engineer: proyectos con Angular, TypeScript, RxJS e integración de IA.',
  path: '/',
};

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  title = 'portfolio-2.x.0';

  constructor(
    private translate: TranslateService,
    private router: Router,
    private route: ActivatedRoute,
    private seo: SeoService,
  ) {
    translate.setDefaultLang('es');
  }

  ngOnInit(): void {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        map(() => {
          let route = this.route;
          while (route.firstChild) {
            route = route.firstChild;
          }
          return (route.snapshot.data['seo'] as SeoData | undefined) ?? DEFAULT_SEO;
        }),
      )
      .subscribe((data) => this.seo.update(data));
  }
}
