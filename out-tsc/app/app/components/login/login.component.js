import { __decorate } from "tslib";
import { Component } from '@angular/core';
let LoginComponent = class LoginComponent {
    constructor(authService) {
        this.authService = authService;
    }
    onSubmit(form) {
        const email = form.value.email;
        const password = form.value.password;
        console.log({ email: email, password: password });
        this.authService.signIn({ email: email, password: password }).subscribe(data => {
            console.log(data);
        });
    }
};
LoginComponent = __decorate([
    Component({
        selector: 'app-login',
        templateUrl: './login.component.html',
        styleUrls: ['./login.component.css']
    })
], LoginComponent);
export { LoginComponent };
//# sourceMappingURL=login.component.js.map