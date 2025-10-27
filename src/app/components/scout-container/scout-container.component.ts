import {
  Component,
  ElementRef,
  ViewChild,
  OnInit,
  OnDestroy
} from '@angular/core';
import { environment } from '../../../environments/environment';

// Declare Webpack Module Federation types
declare const __webpack_init_sharing__: (scope: string) => Promise<void>;
declare const __webpack_share_scopes__: any;

@Component({
  selector: 'app-scout-container',
  template: `
    <div class="max-w-7xl mx-auto px-6 py-8">
      <!-- Header -->
      <div class="mb-8 pb-4 border-b-2 border-fn7-primary">
        <h1 class="text-3xl font-bold text-fn7-dark mb-2">
          fn7 AI Agent Platform
        </h1>
        <p class="text-sm text-gray-600">
          Micro Frontend Demo: Angular 16 + React 18 + Tailwind CSS + SSE
        </p>
      </div>

      <!-- Architecture Info Card -->
      <div class="fn7-card mb-6">
        <h3 class="text-xl font-semibold text-fn7-primary mb-4">
          Architecture
        </h3>
        <ul class="space-y-2">
          <li class="flex items-center text-fn7-dark">
            <span class="text-fn7-success mr-2">✅</span>
            Angular 16.2.12 Host Application
          </li>
          <li class="flex items-center text-fn7-dark">
            <span class="text-fn7-success mr-2">✅</span>
            React 18.2.0 Remote Module (Scout)
          </li>
          <li class="flex items-center text-fn7-dark">
            <span class="text-fn7-success mr-2">✅</span>
            Tailwind CSS 3.4.1 Design System
          </li>
          <li class="flex items-center text-fn7-dark">
            <span class="text-fn7-success mr-2">✅</span>
            Webpack 5.89.0 Module Federation
          </li>
          <li class="flex items-center text-fn7-dark">
            <span class="text-fn7-success mr-2">✅</span>
            Python FastAPI 0.108.0 Backend
          </li>
          <li class="flex items-center text-fn7-dark">
            <span class="text-fn7-success mr-2">✅</span>
            SSE 600+ seconds streaming
          </li>
        </ul>
      </div>

      <!-- React Remote Container -->
      <div #scoutContainer class="min-h-[400px]"></div>
    </div>
  `
})
export class ScoutContainerComponent implements OnInit, OnDestroy {
  @ViewChild('scoutContainer', { static: true })
  containerRef!: ElementRef;

  private unmountFn?: () => void;

  async ngOnInit() {
    try {
      console.log('📦 Loading React Remote Module...');
      console.log('🔗 Remote Entry URL:', environment.remoteEntryUrl);

      // Load the remote entry script dynamically
      await this.loadRemoteEntry(environment.remoteEntryUrl);

      console.log('✅ Remote entry script loaded');

      // Get the container from window
      const container = (window as any).scout;

      if (!container) {
        throw new Error('Remote container "scout" not found on window');
      }

      console.log('✅ Container found:', container);

      // Initialize sharing scope
      await __webpack_init_sharing__('default');
      await container.init(__webpack_share_scopes__.default);

      console.log('✅ Container initialized');

      // Load the exposed module
      const factory = await container.get('./App');
      const module = factory();

      console.log('✅ React module loaded:', module);

      // Mount React component
      const { mount } = module;
      this.unmountFn = mount(this.containerRef.nativeElement);

      console.log('✅ React component mounted');
    } catch (error) {
      console.error('❌ Failed to load React module:', error);

      // Error UI (Tailwind)
      this.containerRef.nativeElement.innerHTML = `
        <div class="bg-red-50 border-2 border-red-500 rounded-lg p-6">
          <h3 class="text-lg font-bold text-red-800 mb-2">
            Error loading Scout module
          </h3>
          <p class="text-red-700 mb-4">
            Make sure React dev server is running on ${environment.remoteEntryUrl.replace('/remoteEntry.js', '')}
          </p>
          <pre class="bg-red-100 p-4 rounded text-sm overflow-auto">${error}</pre>
        </div>
      `;
    }
  }

  private loadRemoteEntry(remoteEntry: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = remoteEntry;
      script.type = 'text/javascript';
      script.async = true;

      script.onload = () => {
        console.log('✅ Script loaded:', remoteEntry);
        resolve();
      };

      script.onerror = (error) => {
        console.error('❌ Script load failed:', error);
        reject(new Error(`Failed to load remote entry: ${remoteEntry}`));
      };

      document.head.appendChild(script);
    });
  }

  ngOnDestroy() {
    if (this.unmountFn) {
      console.log('🧹 Unmounting React component');
      this.unmountFn();
    }
  }
}
