import {Component, inject, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../../environments/environment';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './login.html',
  standalone: true,
  styleUrl: './login.scss'
})
export class Login implements OnInit {

  http = inject(HttpClient);
  fb = inject(FormBuilder);
  router = inject(Router);

  frmGroup: FormGroup;
  loginError: boolean = false;
  securityBaseUrl: string = environment.securityBaseUrl;

  ngOnInit(): void {
    this.frmGroup = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    })
  }

  doLogin() {
    let payload = this.generatePayload();
    this.loginError = false;
    // this.router.navigateByUrl('/dashboard');
    this.http.post(this.securityBaseUrl, payload).subscribe((response: any) => {
      if (response.status) {
        this.router.navigateByUrl('/dashboard');
      } else this.loginError = true;
    }, error => {
      this.loginError = true;
    })
  }

  generatePayload(): any {
    return {
      "RequestId": "12345-REQ",
      "RequestCliedIP": "192.168.1.10",
      "RequestCliedAgent": "Mozilla",
      "RequestAppIP": "",
      "RequestAppBaseUrl": "",
      "BusinessData": JSON.stringify({
          UserId: this.frmGroup.value.username,
          Password: this.frmGroup.value.password,
          Application: "6"
        }),
      "FunctionId": "",
      "BranchId": "",
      "UserId": this.frmGroup.value.username,
      "InstitueId": "",
      "SessionId": "SESSION-7890",
      "RequestDateTime": "2025-08-25T12:34:56Z",
      "SessionTimeout": 0,
      "ApplicationId": 0
    };
  }

}
 