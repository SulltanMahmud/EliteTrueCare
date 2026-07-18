 

import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
} from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";

import { SITE_NAV_ITEMS } from "./site-nav";

@Component({
  selector: "app-header",
  imports: [RouterLink, RouterLinkActive],
  templateUrl: "./header.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  readonly navItems = SITE_NAV_ITEMS;
  readonly appDownloadUrl = "/assets/app/app-release.apk";
  readonly loginUrl = "https://shree.safewayworld.com.np";
  drawerOpen = false;
  productMenuOpen = false;
  appCardOpen = false;
  isScrolled = false;

  // Desktop dropdown hover state
  activeDropdown: string | null = null;

  // Mobile accordion state
  mobileAccordion: string | null = null;

  @HostListener("window:scroll")
  onWindowScroll(): void {
    this.isScrolled = window.scrollY > 60;
  }

  openDropdown(path: string): void {
    this.activeDropdown = path;
  }

  closeDropdown(path: string): void {
    if (this.activeDropdown === path) {
      this.activeDropdown = null;
    }
  }

  toggleMobileAccordion(path: string): void {
    this.mobileAccordion = this.mobileAccordion === path ? null : path;
  }

  toggleDrawer(): void {
    this.drawerOpen = !this.drawerOpen;
    document.body.style.overflow = this.drawerOpen ? "hidden" : "";
  }

  closeDrawer(): void {
    this.drawerOpen = false;
    this.productMenuOpen = false;
    this.mobileAccordion = null;
    document.body.style.overflow = "";
  }

  toggleAppCard(): void {
    this.appCardOpen = !this.appCardOpen;
  }
}