import { Component } from '@angular/core';
import { TeamsComponent} from './teams/teams.component'
import { AsyncPipe, CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { HeaderComponent } from './header.component';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TeamsComponent,CommonModule, RouterOutlet, RouterLink, RouterLinkActive, HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'player_config';
}
