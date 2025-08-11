import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SnackbarService } from '../../shared/services/snackbar.service';
import { LoaderService } from '../../shared/services/loader.service';
import { AuthService } from '../authService/auth.service';
import { StorageService } from '../../Storage/storage.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  isLoading = false;

  loginForm !: FormGroup;
  hidePassword=true;


  constructor(private fb: FormBuilder,
      private router: Router,
      private snackbarService:SnackbarService,
      private authService:AuthService,
      private loader:LoaderService){

    this.loginForm= this.fb.group({

      email:[null,[Validators.email,Validators.required]],
      password:[null,[Validators.required,Validators.minLength]],
       
    })

  }

  togglePasswordVisibility(){

    this.hidePassword = !this.hidePassword;
  }


  //Login Method
  onSubmit(){

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.snackbarService.show(
            'Please fill the form correctly!!',
            'error'
          );
      return;
    }

    this.isLoading = true;
    this.loader.showButtonLoader();

    const payload = this.loginForm.value;

    this.authService.login(payload).subscribe({

      next:(res) =>{

        if(res.userId != null){

          const user={
            id:res.userId,
            role:res.userRole
          }

          StorageService.saveUser(user);
          StorageService.saveToken(res.jwt);

          console.log(res);

          // if(StorageService.isAdminLoggedIn()){

          //   this.router.navigateByUrl("/admin/dashboard");
          // }else if(StorageService.isEmployeeLoggedIn()){

          //   this.router.navigateByUrl("/employee/dashboard");
          // }
          if(StorageService.isUserLoggedIn()){

              this.router.navigateByUrl("/user/user-dashboard");
              this.snackbarService.show(
              'Login Successful!!',
              'success'
            );
          }

        }

      },
      error:(err) =>{

        if (err.status === 401) {
          this.snackbarService.show(
            'Invalid email or password.',
            'error'
          );
        }else if(err.status === 403){
          this.snackbarService.show(
            'Email does not exist,Register to login',
            'error'
          );
          
        } else {
          this.snackbarService.show(
            'Something went wrong. Please try again.',
            'error'
          );
        }
        this.isLoading = false;
        this.loader.hideButtonLoader();

      }
    });

  }

}
