import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { ToastService } from '@pivot-platform/design-system';

/**
 * Home component for the {Module} module.
 * Replace with your feature UI — this is a scaffold example.
 *
 * Uses ToastService from @pivot-platform/design-system for notifications.
 * ToastComponent must be included in the app root (see app.ts).
 */
@Component({
  selector: 'app-{module}-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslocoPipe],
  templateUrl: './{module}-home.component.html',
  styleUrl: './{module}-home.component.scss',
})
export class {Module}HomeComponent {
  private readonly toast = inject(ToastService);

  notify(): void {
    this.toast.show('{module}.home.welcome' , 'success');
  }
}
