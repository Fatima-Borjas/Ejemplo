import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Feature } from '../models/feature.model'; // tu interfaz Feature

@Component({
  selector: 'app-feature-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './feature-cards.component.html',
  styleUrls: ['./feature-cards.component.css']
})
export class FeatureCardComponent {
  @Input() item: any; // Ahora puede recibir cualquier objeto;              // Recibe un item del padre
  @Output() select = new EventEmitter<Feature>(); // Emite evento al padre
  items: any;
  onSelect: any;

  // Se ejecuta al hacer clic en la tarjeta
  onClick() {
    this.select.emit(this.item);
  }
}
