import { AuthService } from './../services/auth.service';
import { Component, inject, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { InputComponent } from "../../shared/components/input/input.component";
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, InputComponent],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  ngOnInit(): void {
    this.initForm();
  }

private readonly authService = new AuthService();
private readonly router = inject(Router);
msgError:string='';
isLoading:boolean=false;
  registerForm!: FormGroup;

  initForm(){
    this.registerForm  = new FormGroup ({ 
    name: new FormControl(null , [Validators.required , Validators.minLength(2) , Validators.maxLength(30)]),
    email: new FormControl(null , [Validators.required , Validators.email]),
    password: new FormControl(null , [Validators.required , Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/)]),
    rePassword: new FormControl(null , [Validators.required]),
    phone: new FormControl(null , [Validators.required , Validators.pattern(/^01[0125][0-9]{8}$/)] ),
  },
  {validators: this.confirmPassword}
);
  }

  submitForm(){
    if(this.registerForm.valid){
      this.isLoading=true;
    this.authService.registerForm(this.registerForm.value).subscribe({
      next: (response)=>{
        console.log(response);
      if (response.message ==="success"){
        this.msgError='';
        this.router.navigate(['/login']);
        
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
      this.registerForm.get('rePassword')?.patchValue('');
      this.registerForm.markAllAsTouched();
    }
  }
  confirmPassword(group: AbstractControl) {
    if(group.get('password')?.value === group.get('rePassword')?.value){
        return null
    }
    else {
        group.get('rePassword')?.setErrors({mismatch:true})

        return {mismatch: true}
    }
}
}
