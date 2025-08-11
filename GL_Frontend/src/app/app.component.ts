import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SnackbarService } from './shared/services/snackbar.service';
import { StorageService } from './Storage/storage.service';
import { UserService } from './user/userServie/user.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'GL_Frontend';

  constructor(private router:Router,private snackbarService:SnackbarService,private userService:UserService){}

  isUserLoggedIn: boolean = false;
  isAdminLoggedIn: boolean = false;
  userId:string='';
  userEmail: string | null=null;

  showLogout: boolean = false;

  ngOnInit(){

    this.router.events.subscribe(event => {
      this.isUserLoggedIn= StorageService.isUserLoggedIn();
      this.isAdminLoggedIn=StorageService.isAdminLoggedIn();
      this.userId=StorageService.getUserId();

    })
    this.userService.me().subscribe({
      next:(res)=>{
        this.userEmail=res.email;
      },
      error:(err)=>{
        this.userEmail=null;
        console.log(err);
      }
    })
  }

  openLogoutModal() {
    this.showLogout = true;
  }

  logout(){
    this.showLogout = false;
    this.userEmail=null;
    StorageService.logout();
    this.router.navigateByUrl("/auth/login");
    this.snackbarService.show('Logout Successfull!! ','success');
  }
}
