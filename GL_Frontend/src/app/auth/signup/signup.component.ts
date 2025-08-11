import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SnackbarService } from '../../shared/services/snackbar.service';
import { LoaderService } from '../../shared/services/loader.service';
import { AuthService } from '../authService/auth.service';

@Component({
  selector: 'app-signup',
  standalone: false,
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {

  signupForm !: FormGroup;
  hidePassword=true;
  isLoading = false;


  constructor(private fb: FormBuilder,
      private router: Router,
      private snackbarService:SnackbarService,
      private authService:AuthService,
      private loader:LoaderService){

    this.signupForm= this.fb.group({

      username:[null,[Validators.required]],
      email:[null,[Validators.email,Validators.required]],
      password:[null,[Validators.required,Validators.minLength]],

    })

  }


  //Hide password method
  togglePasswordVisibility(){

    this.hidePassword = !this.hidePassword;
  }



  //Submit method
  onSubmit(){

    if(this.signupForm.invalid){
      this.signupForm.markAllAsTouched();
      this.snackbarService.show(
            'Please fill the form correctly!!',
            'error'
          );
      return;
    }

    this.isLoading = true;
    this.loader.showButtonLoader();

    const payload = this.signupForm.value;

    this.authService.signup(payload).subscribe({

      next:(res) =>{

        console.log(res);

        if(res.id != null){
          this.router.navigateByUrl('/auth/login');
          this.snackbarService.show(
            'Registration successful! Please Login....',
            'success'
          );
        }

      },
      error:(err) =>{

        console.log(err);
        if (err.status === 406) {
          this.snackbarService.show(
            'Email already registered, please Login!!',
            'error'
          )
        } else {
          this.snackbarService.show(
            'Something went wrong, Please try again!!',
            'error'
          )
        }

        this.isLoading = false;
        this.loader.hideButtonLoader();
      }
    });
  }

}
