import { Injectable } from '@angular/core';

type Cleanup = () => void;

declare global {
  interface Window {
    AOS?: { init: (options: Record<string, unknown>) => void; refreshHard?: () => void };
  }
}

@Injectable({ providedIn: 'root' })
export class LegacyInteractionsService {
  private cleanups: Cleanup[] = [];

  init(): void {
    this.destroy();
    this.initAos();
    this.initScrollReveal();
    this.initHeroSlider();
    this.initHomeProductCarousel();
    this.initTestimonialCarousel();
    this.initGalleryLightbox();
    this.initFutureProjectsSlider();
  }

  destroy(): void {
    for (const cleanup of this.cleanups.splice(0)) cleanup();
  }

  private addCleanup(cleanup: Cleanup): void {
    this.cleanups.push(cleanup);
  }

  private listen(target: EventTarget | null, event: string, handler: EventListener, options?: AddEventListenerOptions): void {
    if (!target) return;
    target.addEventListener(event, handler, options);
    this.addCleanup(() => target.removeEventListener(event, handler, options));
  }

  private initAos(): void {
    if (!window.AOS) return;
    window.AOS.init({ duration: 1000, easing: 'ease-in-out', once: true });
    window.AOS.refreshHard?.();
  }

  private initScrollReveal(): void {
    const elements = document.querySelectorAll<HTMLElement>('.rk-sr, .rk-sg, .ab-sr');
    if (!elements.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add(entry.target.classList.contains('ab-sr') ? 'on' : 'rk-on');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    );
    elements.forEach((element) => observer.observe(element));
    this.addCleanup(() => observer.disconnect());
  }

  private initHeroSlider(): void {
    const track = document.getElementById('sliderTrack') as HTMLElement | null;
    const hero = document.getElementById('heroSlider') as HTMLElement | null;
    const progress = document.getElementById('progressBar') as HTMLElement | null;
    const counter = document.getElementById('counterCurrent');
    const slides = Array.from(document.querySelectorAll<HTMLElement>('.slide'));
    const dots = Array.from(document.querySelectorAll<HTMLElement>('.dot'));
    const thumbs = Array.from(document.querySelectorAll<HTMLElement>('.thumb'));
    if (!track || !hero || !progress || !counter || !slides.length) return;

    const duration = 5500;
    let current = 0;
    let timer = window.setTimeout(() => undefined);
    let touchStart = 0;

    const restartProgress = (): void => {
      window.clearTimeout(timer);
      progress.style.transition = 'none';
      progress.style.width = '0%';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          progress.style.transition = `width ${duration}ms linear`;
          progress.style.width = '100%';
        });
      });
      timer = window.setTimeout(() => goTo(current + 1), duration);
    };

    const goTo = (index: number): void => {
      slides[current]?.classList.remove('active');
      dots[current]?.classList.remove('active');
      thumbs[current]?.classList.remove('active');
      current = (index + slides.length) % slides.length;
      slides[current]?.classList.add('active');
      dots[current]?.classList.add('active');
      thumbs[current]?.classList.add('active');
      track.style.transform = `translateX(-${current * 100}%)`;
      counter.textContent = String(current + 1).padStart(2, '0');
      restartProgress();
    };

    this.listen(document.getElementById('sliderPrev'), 'click', () => goTo(current - 1));
    this.listen(document.getElementById('sliderNext'), 'click', () => goTo(current + 1));
    dots.forEach((dot, index) => this.listen(dot, 'click', () => goTo(index)));
    thumbs.forEach((thumb, index) => this.listen(thumb, 'click', () => goTo(index)));
    this.listen(hero, 'mouseenter', () => window.clearTimeout(timer));
    this.listen(hero, 'mouseleave', restartProgress);
    this.listen(hero, 'touchstart', ((event: TouchEvent) => {
      touchStart = event.touches[0]?.clientX ?? 0;
    }) as EventListener, { passive: true });
    this.listen(hero, 'touchend', ((event: TouchEvent) => {
      const delta = touchStart - (event.changedTouches[0]?.clientX ?? 0);
      if (Math.abs(delta) > 50) goTo(delta > 0 ? current + 1 : current - 1);
    }) as EventListener);
    this.listen(document, 'keydown', ((event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') goTo(current - 1);
      if (event.key === 'ArrowRight') goTo(current + 1);
    }) as EventListener);
    this.addCleanup(() => window.clearTimeout(timer));
    restartProgress();
  }

  private initHomeProductCarousel(): void {
    const track = document.getElementById('rkProdTrack') as HTMLElement | null;
    const prev = document.getElementById('rkPrevBtn') as HTMLButtonElement | null;
    const next = document.getElementById('rkNextBtn') as HTMLButtonElement | null;
    const dots = document.getElementById('rkProdDots');
    const carousel = document.querySelector('.rk-prod-carousel');
    if (!track || !prev || !next || !dots) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>('.rk-prod-card'));
    if (!cards.length) return;
    let current = 0;
    let autoTimer = window.setInterval(() => undefined);

    const visible = (): number => {
      if (window.innerWidth <= 640) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 4;
    };
    const maxSlide = (): number => Math.max(0, cards.length - visible());

    const updateDots = (): void => {
      dots.querySelectorAll('.rk-prod-dot').forEach((dot, index) => dot.classList.toggle('rk-active', index === current));
    };
    const goTo = (index: number): void => {
      const max = maxSlide();
      current = index > max ? 0 : index < 0 ? max : index;
      track.style.transform = `translateX(-${current * (cards[0]?.getBoundingClientRect().width ?? 0)}px)`;
      updateDots();
    };
    const buildDots = (): void => {
      dots.innerHTML = '';
      for (let index = 0; index <= maxSlide(); index += 1) {
        const dot = document.createElement('button');
        dot.className = `rk-prod-dot${index === current ? ' rk-active' : ''}`;
        dot.type = 'button';
        dot.addEventListener('click', () => {
          resetAuto();
          goTo(index);
        });
        dots.appendChild(dot);
      }
    };
    const stopAuto = (): void => window.clearInterval(autoTimer);
    const startAuto = (): void => {
      stopAuto();
      autoTimer = window.setInterval(() => goTo(current + 1), 3000);
    };
    const resetAuto = (): void => {
      stopAuto();
      startAuto();
    };

    buildDots();
    this.listen(prev, 'click', () => {
      resetAuto();
      goTo(current - 1);
    });
    this.listen(next, 'click', () => {
      resetAuto();
      goTo(current + 1);
    });
    this.listen(carousel, 'mouseenter', stopAuto);
    this.listen(carousel, 'mouseleave', startAuto);
    this.listen(window, 'resize', () => {
      current = 0;
      buildDots();
      goTo(0);
    });
    this.addCleanup(() => stopAuto());
    startAuto();
  }

  private initTestimonialCarousel(): void {
    const track = document.getElementById('tsTrack') as HTMLElement | null;
    const dots = document.getElementById('tsDots');
    const prev = document.getElementById('tsPrev');
    const next = document.getElementById('tsNext');
    if (!track || !dots) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>('.rk-ts-card'));
    if (!cards.length) return;
    let current = 0;
    let timer = window.setInterval(() => undefined);
    let touchStart = 0;

    const visible = (): number => (window.innerWidth <= 500 ? 1 : window.innerWidth <= 760 ? 2 : 3);
    const maxSlide = (): number => Math.max(0, cards.length - visible());
    const buildDots = (): void => {
      dots.innerHTML = '';
      for (let index = 0; index <= maxSlide(); index += 1) {
        const dot = document.createElement('button');
        dot.className = `rk-ts-dot${index === current ? ' on' : ''}`;
        dot.type = 'button';
        dot.addEventListener('click', () => {
          resetAuto();
          goTo(index);
        });
        dots.appendChild(dot);
      }
    };
    const goTo = (index: number): void => {
      current = Math.max(0, Math.min(index, maxSlide()));
      track.style.transform = `translateX(-${current * ((cards[0]?.offsetWidth ?? 0) + 20)}px)`;
      dots.querySelectorAll('.rk-ts-dot').forEach((dot, index) => dot.classList.toggle('on', index === current));
    };
    const stopAuto = (): void => window.clearInterval(timer);
    const startAuto = (): void => {
      stopAuto();
      timer = window.setInterval(() => goTo(current >= maxSlide() ? 0 : current + 1), 3000);
    };
    const resetAuto = (): void => {
      stopAuto();
      startAuto();
    };

    this.listen(prev, 'click', () => {
      resetAuto();
      goTo(current - 1);
    });
    this.listen(next, 'click', () => {
      resetAuto();
      goTo(current + 1);
    });
    this.listen(track, 'mouseenter', stopAuto);
    this.listen(track, 'mouseleave', resetAuto);
    this.listen(track, 'touchstart', ((event: TouchEvent) => {
      touchStart = event.touches[0]?.clientX ?? 0;
    }) as EventListener, { passive: true });
    this.listen(track, 'touchend', ((event: TouchEvent) => {
      const delta = (event.changedTouches[0]?.clientX ?? 0) - touchStart;
      if (delta < -40) {
        resetAuto();
        goTo(current + 1);
      } else if (delta > 40) {
        resetAuto();
        goTo(current - 1);
      }
    }) as EventListener);
    this.listen(window, 'resize', () => {
      current = 0;
      buildDots();
      goTo(0);
    });
    this.addCleanup(() => stopAuto());
    buildDots();
    startAuto();
  }

  private initGalleryLightbox(): void {
    const lightbox = document.getElementById('rkLightbox');
    const image = document.getElementById('rkLbImg') as HTMLImageElement | null;
    const caption = document.getElementById('rkLbCaption');
    const close = document.getElementById('rkLbClose');
    const prev = document.getElementById('rkLbPrev');
    const next = document.getElementById('rkLbNext');
    const filterButtons = Array.from(document.querySelectorAll<HTMLElement>('.rk-filter-btn'));
    const galleryItems = Array.from(document.querySelectorAll<HTMLElement>('.rk-gal-item'));
    const cards = Array.from(document.querySelectorAll<HTMLElement>('.rk-gal-card'));
    if (!lightbox || !image || !caption || !cards.length) return;

    let visibleCards: HTMLElement[] = [];
    let index = 0;

    filterButtons.forEach((button) => {
      this.listen(button, 'click', () => {
        filterButtons.forEach((item) => item.classList.remove('active'));
        button.classList.add('active');
        const filter = button.dataset['filter'];
        galleryItems.forEach((item) => item.classList.toggle('hidden', filter !== 'all' && item.dataset['cat'] !== filter));
      });
    });

    const currentVisibleCards = (): HTMLElement[] => Array.from(document.querySelectorAll<HTMLElement>('.rk-gal-item:not(.hidden) .rk-gal-card'));
    const show = (): void => {
      const card = visibleCards[index];
      image.src = card.dataset['img'] ?? '';
      image.alt = card.dataset['caption'] ?? '';
      caption.textContent = card.dataset['caption'] ?? '';
    };
    const open = (card: HTMLElement): void => {
      visibleCards = currentVisibleCards();
      index = Math.max(0, visibleCards.indexOf(card));
      show();
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    };
    const closeLightbox = (): void => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    };
    const move = (delta: number): void => {
      index = (index + delta + visibleCards.length) % visibleCards.length;
      show();
    };

    cards.forEach((card) => this.listen(card, 'click', () => open(card)));
    this.listen(close, 'click', closeLightbox);
    this.listen(prev, 'click', () => move(-1));
    this.listen(next, 'click', () => move(1));
    this.listen(lightbox, 'click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    this.listen(document, 'keydown', ((event: KeyboardEvent) => {
      if (!lightbox.classList.contains('open')) return;
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') move(-1);
      if (event.key === 'ArrowRight') move(1);
    }) as EventListener);
  }

  private initFutureProjectsSlider(): void {
    const track = document.getElementById('rkFpTrack') as HTMLElement | null;
    const dots = document.getElementById('rkFpDots');
    const fill = document.getElementById('rkFpFill') as HTMLElement | null;
    const number = document.getElementById('rkFpNum');
    const slider = document.getElementById('rkFpSlider');
    if (!track || !dots || !fill || !number || !slider) return;

    const slides = Array.from(track.querySelectorAll<HTMLElement>('.rk-fp-slide'));
    const previews = Array.from(document.querySelectorAll<HTMLElement>('.rk-fp-preview-item'));
    if (!slides.length) return;
    const duration = 5000;
    let current = 0;
    let timer = window.setTimeout(() => undefined);
    let touchStart = 0;

    const restartProgress = (): void => {
      window.clearTimeout(timer);
      fill.style.transition = 'none';
      fill.style.width = '0%';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          fill.style.transition = `width ${duration}ms linear`;
          fill.style.width = '100%';
        });
      });
      timer = window.setTimeout(() => goTo(current + 1), duration);
    };
    const goTo = (index: number): void => {
      slides[current]?.classList.remove('active');
      dots.querySelectorAll('.rk-fp-dot')[current]?.classList.remove('on');
      previews[current]?.classList.remove('on');
      current = (index + slides.length) % slides.length;
      slides[current]?.classList.add('active');
      dots.querySelectorAll('.rk-fp-dot')[current]?.classList.add('on');
      previews[current]?.classList.add('on');
      track.style.transform = `translateX(-${current * 100}%)`;
      number.textContent = String(current + 1).padStart(2, '0');
      restartProgress();
    };

    dots.innerHTML = '';
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.className = `rk-fp-dot${index === 0 ? ' on' : ''}`;
      dot.type = 'button';
      dot.addEventListener('click', () => goTo(index));
      dots.appendChild(dot);
    });
    this.listen(document.getElementById('rkFpPrev'), 'click', () => goTo(current - 1));
    this.listen(document.getElementById('rkFpNext'), 'click', () => goTo(current + 1));
    previews.forEach((preview, index) => this.listen(preview, 'click', () => goTo(index)));
    this.listen(slider, 'mouseenter', () => window.clearTimeout(timer));
    this.listen(slider, 'mouseleave', restartProgress);
    this.listen(slider, 'touchstart', ((event: TouchEvent) => {
      touchStart = event.touches[0]?.clientX ?? 0;
    }) as EventListener, { passive: true });
    this.listen(slider, 'touchend', ((event: TouchEvent) => {
      const delta = touchStart - (event.changedTouches[0]?.clientX ?? 0);
      if (Math.abs(delta) > 50) goTo(delta > 0 ? current + 1 : current - 1);
    }) as EventListener);
    this.addCleanup(() => window.clearTimeout(timer));
    restartProgress();
  }
}
