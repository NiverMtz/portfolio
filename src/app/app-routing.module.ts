import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LandingComponent } from './pages/landing/landing.component';
import { MyProjectsComponent } from './pages/my-projects/my-projects.component';
import { SeoData } from './core/seo/seo.service';

const HOME_SEO: SeoData = {
  title: 'Niver Martínez — Full Stack LLM Developer & Software Engineer',
  description:
    'Portafolio de Niver Martínez, Full Stack LLM Developer y Software Engineer: proyectos con Angular, TypeScript, RxJS e integración de IA.',
  path: '/',
};

const routes: Routes = [
  { path: 'landing', component: LandingComponent, data: { seo: { ...HOME_SEO, path: '/landing' } } },
  {
    path: 'projects',
    component: MyProjectsComponent,
    data: {
      seo: {
        title: 'Proyectos — Niver Martínez',
        description:
          'Selección de proyectos de Niver Martínez: aplicaciones Angular/Ionic, portales empresariales de onboarding e integraciones con LLMs.',
        path: '/projects',
      } as SeoData,
    },
  },
  { path: '**', component: LandingComponent, data: { seo: HOME_SEO } },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
