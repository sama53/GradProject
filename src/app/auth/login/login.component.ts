import { AuthService } from './../services/auth.service';
import { Component, inject, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { InputComponent } from "../../shared/components/input/input.component";
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, InputComponent],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  ngOnInit(): void {
    this.initForm();
  }

private readonly authService = new AuthService();
private readonly router = inject(Router);
msgError:string='';
isLoading:boolean=false;
  loginForm!: FormGroup

  initForm(){
    this.loginForm = new FormGroup ({ 
  
    email: new FormControl(null , [Validators.required , Validators.email]),
    password: new FormControl(null , [Validators.required , Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/)]),
   
  },
 
);
  }


  submitForm(){
    if(this.loginForm.valid){
      this.isLoading=true;
    this.authService.loginForm(this.loginForm.value).subscribe({
      next: (response)=>{
        console.log(response);
      if (response.message ==="success"){
        this.msgError='';
       this.router.navigate(['/home']);
        
      }
      this.isLoading=false;
      },
     
      error: (error)=>{
        console.log(error);
        this.msgError=error.error.message;
        this.isLoading=false;
      }
    });
    }
      else{
      this.loginForm.markAllAsTouched();
    }
  }
  

}
