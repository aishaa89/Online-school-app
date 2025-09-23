import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthServiceService } from '../../Services/auth-service.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {

  Registerform!:FormGroup;
  errorMessage:string='';

  constructor(private fb:FormBuilder,private router:Router,
    private _AuthService:AuthServiceService){

       this.Registerform =this.fb.group({
     username:['',[Validators.required]],  
    email:['',[Validators.required,Validators.email]],
    password:['',[Validators.required,Validators.pattern(/^[A-Za-z0-9]{6,}$/)]],
     confirmPassword: ['', Validators.required]
        }, { validator: this.passwordMatchValidator });
 

  }


     passwordMatchValidator(formGroup: FormGroup) {
        const password = formGroup.get('password')?.value;
        const confirmPassword = formGroup.get('confirmPassword')?.value;
        return password === confirmPassword ? null : { mismatch: true };
      }



    submitRegister(){
    if(this.Registerform.valid){
      console.log(this.Registerform.value);
    if(this._AuthService.SignUp(this.Registerform,"admin")){
    this.router.navigate(['auth/login']);
       
    } else{
     this.errorMessage="Email Already Exist";
   }
       
   
        
    }

  }

}
