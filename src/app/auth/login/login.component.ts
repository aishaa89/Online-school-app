import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthServiceService } from '../../Services/auth-service.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  loginform!: FormGroup;
   errorMessage = '';
   userData: any;

  constructor(private fb:FormBuilder,private router:Router,
    private _authService:AuthServiceService){

     this.loginform =this.fb.group({
    email:['',[Validators.required,Validators.email]],
    password:['',[Validators.required,Validators.pattern(/^[A-Za-z0-9]{6,}$/)]],
  });
  }

    onsubmit():void{
      if(this.loginform.valid){
          this. _authService.login(this.loginform).subscribe(success => {
      if (success) {
        if(this._authService.getDecodedToken().role==='admin'){
        this.router.navigate(['/admin']);

        }else{
        this.router.navigate(['/user']);
          
        }
        console.log(this._authService.getDecodedToken().username);
         
      } else {
        this.errorMessage = 'Invalid credentials.';
        console.log(this.errorMessage);
        
      }
    });
  }
        }
   

    GotoSignUp(){
    this.router.navigate(['auth/register']);
  }

  
}
