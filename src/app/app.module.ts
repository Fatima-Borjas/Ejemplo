import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { InicioComponent } from './inicio/inicio.component';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { AuthInterceptor } from './interceptor/auth.interceptor'; // 👈 Importa tu interceptor
import { FeatureCardComponent } from './feature-cards/feature-cards.component';

@NgModule({
  declarations: [
    // Si usas componentes standalone, no es necesario declararlos aquí
    //AppComponent,
    //InicioComponent,
    //LoginComponent,
    //HomeComponent
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    FormsModule,
    HttpClientModule,
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true   // 👈 Importante para permitir múltiples interceptores
    }
  ],
  //bootstrap: [AppComponent]
})
export class AppModule {}
