import {
  Component,
  ElementRef,
  AfterViewInit,
  OnDestroy,
  ChangeDetectionStrategy,
} from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
  selector: "app-future-projects-page",
  imports: [RouterLink],
  templateUrl: "./future-projects.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FutureProjectsPageComponent implements AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;

  constructor(private host: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    const root = this.host.nativeElement;

    const reveals = root.querySelectorAll<HTMLElement>(".r-reveal");
    this.observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && e.target.classList.add("is-visible"),
        ),
      { threshold: 0.15 },
    );
    reveals.forEach((el) => this.observer!.observe(el));

    const animateFillsIn = (container: HTMLElement) => {
      container.querySelectorAll<HTMLElement>("[data-fill]").forEach((bar) => {
        const val = bar.getAttribute("data-fill");
        requestAnimationFrame(() => (bar.style.width = val + "%"));
      });
    };

    root
      .querySelectorAll<HTMLElement>(".accordion-collapse")
      .forEach((panel) => {
        panel.addEventListener("shown.bs.collapse", () =>
          animateFillsIn(panel),
        );
      });

    const shown = root.querySelector<HTMLElement>("#collapseOne");
    if (shown?.classList.contains("show")) animateFillsIn(shown);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}