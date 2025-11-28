import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';
import { AvatarModule } from 'primeng/avatar';

@Component({
    selector: 'app-user-menu',
    standalone: true,
    imports: [CommonModule, RouterModule, ButtonModule, MenuModule, AvatarModule],
    template: `
        <div class="flex align-items-center ml-2">
            <p-avatar label="RS" styleClass="mr-2" size="large" shape="circle"></p-avatar>
            <span class="font-bold text-lg mr-3">Ronald Sánchez</span>

            <p-menu #menu [model]="items" [popup]="true" appendTo="body"></p-menu>
            <button pButton icon="pi pi-angle-down" class="p-button-rounded p-button-text" (click)="menu.toggle($event)"></button>
        </div>
    `
})
export class UserMenuComponent {
    items: MenuItem[] = [];

    ngOnInit() {
        this.items = [
            {
                label: 'Opciones',
                items: [
                    {
                        label: 'Configuración',
                        icon: 'pi pi-cog',
                        routerLink: ['/settings'] // Placeholder for settings page
                    },
                    {
                        label: 'Cerrar Sesión',
                        icon: 'pi pi-sign-out',
                        command: () => {
                            console.log('Cerrar sesión...');
                            // Implement actual logout logic here
                        }
                    }
                ]
            }
        ];
    }
}
