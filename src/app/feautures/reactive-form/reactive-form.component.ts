import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  templateUrl: './reactive-form.component.html',
  styleUrls: ['./reactive-form.component.scss']
})
export class ReactiveFormComponent implements OnInit {

  signUpForm !: FormGroup
  categories: string[] = [
    'Open',
    'OBC',
    'SC',
    'ST',
    'VJ-A',
    'NT-B',
    'NT-C',
    'NT-D',
    'SBC',
    'EWS'
  ];

  cities: string[] = [
    'Mumbai',
    'Pune',
    'Nagpur',
    'Nashik',
    'Aurangabad',
    'Thane',
    'Kolhapur',
    'Solapur',
    'Amravati',
    'Nanded',
    'Latur',
    'Udgir',
    'Sangli',
    'Satara',
    'Jalgaon',
    'Akola',
    'Ahmednagar',
    'Chhatrapati Sambhajinagar',
    'Beed',
    'Parbhani'
  ];

  states: string[] = [
    'Andhra Pradesh',
    'Arunachal Pradesh',
    'Assam',
    'Bihar',
    'Chhattisgarh',
    'Goa',
    'Gujarat',
    'Haryana',
    'Himachal Pradesh',
    'Jharkhand',
    'Karnataka',
    'Kerala',
    'Madhya Pradesh',
    'Maharashtra',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Odisha',
    'Punjab',
    'Rajasthan',
    'Sikkim',
    'Tamil Nadu',
    'Telangana',
    'Tripura',
    'Uttar Pradesh',
    'Uttarakhand',
    'West Bengal'
  ];

  relationships: string[] = [
    'Father',
    'Mother',
    'Brother',
    'Sister',
    'Husband',
    'Wife',
    'Son',
    'Daughter',
    'Grandfather',
    'Grandmother',
    'Uncle',
    'Aunt',
    'Guardian',
    'Other'
  ];

  bothPassSame: boolean = true
  passNotMatch !: string
  inValidDependent: boolean = false
  isValidSkill: boolean = false
  showPassword: boolean = false
  showConfirmPassword: boolean = false
  specialCharacter: boolean = false
  numberChracter: boolean = false
  capitalCharacter: boolean = false
  smallCharacter: boolean = false
  showPasswordValidation : boolean =  false
  constructor() { }

  ngOnInit(): void {
    this.createForm()
    this.onPatchData()
    this.confirmPassword()
    this.onCheckPasswordValues()
  }

  createForm() {
    this.signUpForm = new FormGroup({
      fullName: new FormControl(null, [Validators.required, Validators.minLength(5), Validators.maxLength(15), Validators.pattern('^[a-zA-Z ]+$')]),
      email: new FormControl(null, new FormControl(null, [Validators.required, Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')])),
      contact: new FormControl(null, [Validators.required, Validators.pattern('^[6-9][0-9]{9}$')]),
      dob: new FormControl(null, [Validators.required]),
      category: new FormControl(null, [Validators.required]),
      isAddressSame: new FormControl(null, [Validators.required]),
      password: new FormControl(null, [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/)]),
      confirmPassWord: new FormControl(null, [Validators.required]),
      address: new FormGroup({
        current: new FormGroup({
          street: new FormControl(null, [Validators.required]),
          city: new FormControl(null, [Validators.required]),
          pincode: new FormControl(null, [Validators.required, Validators.pattern('^[1-9][0-9]{5}$')]),
          state: new FormControl(null, [Validators.required]),
        }),
        permanent: new FormGroup({
          street: new FormControl(null, [Validators.required]),
          city: new FormControl(null, [Validators.required]),
          pincode: new FormControl(null, [Validators.required, Validators.pattern('^[1-9][0-9]{5}$')]),
          state: new FormControl(null, [Validators.required]),
        })
      }),
      skills: new FormArray([new FormControl(null, [Validators.required])]),
      dependents: new FormArray([new FormGroup({
        name: new FormControl(null, [Validators.required]),
        contact: new FormControl(null, [Validators.required]),
        relation: new FormControl(null, [Validators.required]),
      })])
    })
  }


  get allControls() {
    return this.signUpForm.value
  }

  get getSkills() {
    return this.signUpForm.get('skills') as FormArray
  }

  get getDependents() {
    return this.signUpForm.get('dependents') as FormArray
  }

  get currentAddress() {
    return this.signUpForm.get('address')?.get('current')
  }

  get permanenttAddress() {
    return this.signUpForm.get('address')?.get('permanent')
  }

  onAddNewSkill() {
    if (this.signUpForm.get('skills')?.valid) {
      this.isValidSkill = false
      this.getSkills.push(new FormControl(null, [Validators.required]))
    }
    else {
      this.isValidSkill = true
    }
  }

  onRemoveSkill(i: number) {
    this.getSkills.removeAt(i)
  }

  onAddDependent() {
    if (this.signUpForm.get('dependents')?.valid) {
      this.inValidDependent = false
      this.getDependents.push(new FormGroup({
        name: new FormControl(null, [Validators.required]),
        contact: new FormControl(null, [Validators.required]),
        relation: new FormControl(null, [Validators.required]),
      }))
    }
    else {
      this.inValidDependent = true
    }
  }

  onRemoveDependent(i: number) {
    this.getDependents.removeAt(i)
  }

  onPatchData() {
    // console.log('hello')
    let isAddressSameControl = this.signUpForm.get('isAddressSame')
    let currentAddress = this.signUpForm.get('address')?.get('current')
    // console.log(currentAddress)
    let permanentAddress = this.signUpForm.get('address')?.get('permanent')

    isAddressSameControl?.valueChanges
      .subscribe(res => {
        if (res) {
          console.log(res)
          permanentAddress?.patchValue(currentAddress?.value)
          permanentAddress?.disable()
        }
        else {
          permanentAddress?.reset()
          permanentAddress?.enable()
        }
      })
  }

  confirmPassword() {
    let password = this.signUpForm.get('password')
    let confirmPassword = this.signUpForm.get('confirmPassWord')
    confirmPassword?.valueChanges
      .subscribe(res => {
        // console.log(res)
        if (res != password?.value) {
          // console.log('error')
          this.bothPassSame = false
          this.passNotMatch = 'Confirm password must match with password'
        }
        else {
          this.passNotMatch = ''
        }
      })
  }

  onShowPassword() {
    this.showPassword = !this.showPassword
  }

  onShowConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword
  }

  onCheckPasswordValues() {
    let password = this.signUpForm.get('password')
    password?.valueChanges
      .subscribe(value => {

        if(value){
          this.showPasswordValidation = true
        }

        this.specialCharacter = /[@$!%*?&#_]/.test(value)

        this.numberChracter = /[0-9]/.test(value)

        this.capitalCharacter = /[A-Z]/.test(value)

        this.smallCharacter = /[a-z]/.test(value)

        if(this.specialCharacter && this.numberChracter && this.capitalCharacter && this.smallCharacter) {
          this.showPasswordValidation = false
        }

      })
  }

}
