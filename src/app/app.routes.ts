import { Routes } from '@angular/router';

import { ProductPageComponent } from './features/products/product-page.component';
import { AboutPageComponent } from './pages/about/about.component';
import { ContactPageComponent } from './pages/contact/contact.component';
import { FutureProjectsPageComponent } from './pages/future-projects/future-projects.component';
import { GalleryPageComponent } from './pages/gallery/gallery.component';
import { HomePageComponent } from './pages/home/home.component';
import { EliteTrueCarePageComponent } from './pages/elite-true-care/elite-true-care.component';
import { TeamPageComponent } from './pages/team/team.component';
import { TestimonialsPageComponent } from './pages/testimonials/testimonials.component';
import { PrivacyPolicyPageComponent } from './pages/privacy-policy/privacy-policy.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent, title: 'Elite True Care | Home' },
  { path: 'about', component: AboutPageComponent, title: 'About Elite True Care' },
  { path: 'products', component: ProductPageComponent, title: 'Elite True Care Products' },
  { path: 'team', component: TeamPageComponent, title: 'Elite True Care Team' },
  { path: 'testimonials', component: TestimonialsPageComponent, title: 'Elite True Care Testimonials' },
  { path: 'gallery', component: GalleryPageComponent, title: 'Elite True Care Gallery' },
  { path: 'future-projects', component: FutureProjectsPageComponent, title: 'Elite True Care Future Projects' },
  { path: 'elite-true-care', component: EliteTrueCarePageComponent, title: 'Elite True Care Group' },
  { path: 'contact', component: ContactPageComponent, title: 'Contact Elite True Care' },
  { path: 'privacy-policy', component: PrivacyPolicyPageComponent, title: 'Privacy Policy Elite True Care' },
  { path: 'index.html', redirectTo: '', pathMatch: 'full' },
  { path: 'about.html', redirectTo: 'about', pathMatch: 'full' },
  { path: 'product.html', redirectTo: 'products', pathMatch: 'full' },
  { path: 'advisor.html', redirectTo: 'team', pathMatch: 'full' },
  { path: 'testi.html', redirectTo: 'testimonials', pathMatch: 'full' },
  { path: 'Programgallery.html', redirectTo: 'gallery', pathMatch: 'full' },
  { path: 'Events.html', redirectTo: 'future-projects', pathMatch: 'full' },
  { path: 'elite-true-care.html', redirectTo: 'elite-true-care', pathMatch: 'full' },
  { path: 'contact.html', redirectTo: 'contact', pathMatch: 'full' },
  { path: 'privacy-policy.html', redirectTo: 'privacy-policy', pathMatch: 'full' },
  { path: '**', redirectTo: '' },
];
