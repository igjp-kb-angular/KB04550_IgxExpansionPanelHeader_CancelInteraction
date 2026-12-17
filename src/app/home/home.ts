import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IGX_EXPANSION_PANEL_DIRECTIVES, IExpansionPanelCancelableEventArgs } from '@infragistics/igniteui-angular/expansion-panel';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IGX_EXPANSION_PANEL_DIRECTIVES],
})
export class Home {
  // interaction イベントをキャンセルして、展開を抑止する
  protected handleInteraction(event: IExpansionPanelCancelableEventArgs): void {
    event.cancel = true;
  }
}
