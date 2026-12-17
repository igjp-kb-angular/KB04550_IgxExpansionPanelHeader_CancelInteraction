import { Component } from '@angular/core';
import { IExpansionPanelCancelableEventArgs } from 'igniteui-angular/lib/expansion-panel/expansion-panel.common';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'kb4550-app1';

  constructor(){}

  handleInteraction(event: IExpansionPanelCancelableEventArgs){
    event.cancel = true;
  }
}
