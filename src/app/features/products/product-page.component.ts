import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

import { PRODUCT_CATALOG, PRODUCT_TABS, ProductCategory, ProductItem } from './product-data';

@Component({
  selector: 'app-product-page',
  templateUrl: './product-page.component.html',
  styleUrl: './product-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductPageComponent {
  readonly tabs = PRODUCT_TABS;
  readonly catalog = PRODUCT_CATALOG;
  readonly activeTab = signal<ProductCategory>('health');
  readonly selectedProduct = signal<ProductItem | null>(null);
  readonly products = computed(() => this.catalog[this.activeTab()]);

  selectTab(tab: ProductCategory): void {
    this.activeTab.set(tab);
  }

  openProduct(product: ProductItem): void {
    this.selectedProduct.set(product);
    document.body.style.overflow = 'hidden';
  }

  closeProduct(): void {
    this.selectedProduct.set(null);
    document.body.style.overflow = '';
  }
}
