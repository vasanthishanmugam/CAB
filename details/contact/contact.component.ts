import { Component, OnInit, Output, EventEmitter, AfterViewInit } from '@angular/core';
import { FormControl, Validators, FormGroup, FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { BaccnService } from '../../../service/baccn.service';


@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})

export class ContactComponent implements OnInit, AfterViewInit {
  @Output() isContactFormValid: EventEmitter<any> = new EventEmitter<any>();
  @Output() isBillingFormValid: EventEmitter<any> = new EventEmitter<any>();


  showhide: boolean;
  submitted: boolean;
  selected = 'Guangdong';
  contactForm: FormGroup;
  emailPattern: RegExp = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  mobilePattern: RegExp = /^((1){1}){1}[1-9]{1}[0-9]{9}$/;
  phoneNumberpattern: RegExp = /^\(?([0-9]{2,3})\)?[-]?([0-9]{7,12})[-]?([0-9]{1,4})$/;
  validForm: boolean = false;
  billingForm: FormGroup;
  bothvalidForms: boolean = false;
  buttonName: string;
  disableBillingShipping: boolean;
  showBillingShipping: boolean;
  isContactFormValidFlag: boolean;
  private formsChecked: boolean;
  isBillingFormValidFlag: boolean;
  public element: any;

  billingOption: string;
  billingValues: string[] = ['是', '否(请注明原因及账单地址)'];

  pickupOption: string;
  pickupValues: string[] = ['是', '否'];


  taxTypeOption: string;
  taxTypeValues: string[] = ['是(我们的客服人员会尽快与您联系)', '否'];

  statementOption: string;
  statementValues: string[] = ['增值税一般纳税人', '增值税小规模纳税人'];

    title: string;
  titleValues: string[] = ['先生', '太太', '小姐', '女士'];

  businessType: string;
  businessTypeValues: string[] = [
    "自然人独资企业 (需要法人身份证)",
    "本地外国(地区)企业常驻代表机构登记证",
    "本地事业单位法人证书",
    "非本地企业法人营业执照e",
    "物流公司",
    "非物流公司但营业执照中营业范围包含物流",
    "个人独资企业 (需要法人身份证)",
    "个体工商户 (需要法人身份证)",
    "本地企业法人营业执照"
  ];

  businessNature: string;
  businessNatureValues: string[] = [
    "货物运输",
    "商务服务",
    "纺织及家具",
    "药品及制药",
    "电子产品",
    "家具制造",
    "珠宝、手表、宝石、贵金属",
    "塑胶制品",
    "玩具及模型",
    "批发贸易",
    "其他(请注明)"
  ];

  provinceList: string;
  provinceListValues: string[] = [
    "安徽省",
    "北京市",
    "重庆市",
    "福建省",
    "甘肃省",
    "广东省",
    "贵州省",
    "海南省",
    "河北省",
    "黑龙江省",
    "黑龙江省",
    "河北省",
    "湖南省",
    "江苏省",
    "江西省",
    "吉林省",
    "辽宁省",
    "青海省",
    "陕西省",
    "山东省",
    "上海市",
    "山西省",
    "四川省",
    "天津市",
    "云南省",
    "浙江省",
    "其他地区"
];



  fragment;
  constructor(private fb: FormBuilder, private router: Router, private baccnService: BaccnService, private route: ActivatedRoute) {
    this.route.fragment.subscribe(fragment => {
      if (fragment) {
        this.fragment = fragment;
      }

    });

    this.contactForm = fb.group(
      {
        'title': [this.baccnService.detailModel.title, Validators.required],
        'userName': [this.baccnService.detailModel.userName, [Validators.required, Validators.minLength(2), Validators.maxLength(10)]],
        'designation': [this.baccnService.detailModel.designation, Validators.required],
        'email': [this.baccnService.detailModel.email, [Validators.required, Validators.pattern(this.emailPattern)]],
        'mobileNumber1': [this.baccnService.detailModel.mobileNumber1, [Validators.required, Validators.pattern(this.mobilePattern)]],
        'phoneNumber': [this.baccnService.detailModel.phoneNumber],
        'mobileNumber2': [this.baccnService.detailModel.mobileNumber2],

        'companyNameCN': [this.baccnService.detailModel.companyNameCN, [Validators.required]],
        'companyNameEN': [this.baccnService.detailModel.companyNameEN, [Validators.required]],
        'taxPayerID': [this.baccnService.detailModel.taxPayerID, Validators.required],
        'businessType': [this.baccnService.detailModel.businessType, Validators.required],
        'businessNature': [this.baccnService.detailModel.businessNature, Validators.required],
        'provinceList': [this.baccnService.detailModel.provinceList, Validators.required],
        
        'companyAddress': [this.baccnService.detailModel.companyAddress, Validators.required],
        'postalCode1': [this.baccnService.detailModel.postalCode1, Validators.required],
        
        'pickupOption': [this.baccnService.detailModel.pickupOption, Validators.required],

        

        'ShipValForm': this.getshipvalform(0),

        'NatureOthersForm': this.getNatureOthersForm(0)
      });

    if (!this.baccnService.detailModel.pickupOption || (this.baccnService.detailModel.pickupOption && this.baccnService.detailModel.pickupOption === 'Yes')) {
      this.contactForm.removeControl('ShipValForm');
    }
    
    if (baccnService.detailModel.isNotContinueRequired) {
      this.bothvalidForms = true;
    }

    this.baccnService.checkCompanyAndContactForms.subscribe((check) => {
      if (check) {
        this.validateContactForm(true);

      }
    });

    this.billingForm = fb.group({
      'bankName': [this.baccnService.detailModel.bankName, Validators.required],
      'bankACNumber': [this.baccnService.detailModel.bankACNumber, Validators.required],
      'shippingNeeds': [this.baccnService.detailModel.shippingNeeds],
      'taxTypeOption': [this.baccnService.detailModel.taxTypeOption, Validators.required],
      'statementOption': [this.baccnService.detailModel.statementOption, Validators.required],
      'shippingCheckbox': [this.baccnService.detailModel.shippingCheckbox],
      'billingCheckbox': [this.baccnService.detailModel.billingCheckbox],
      'billingOption': [this.baccnService.detailModel.billingOption, Validators.required],

      'BillValForm': this.getbillvalform(0),
      'StateValForm': this.getStateValForm(0),

    }
    );
    if (!this.baccnService.detailModel.billingOption || (this.baccnService.detailModel.billingOption && this.baccnService.detailModel.billingOption === '是')) {
      this.billingForm.removeControl('BillValForm');
    }
    if (!this.baccnService.detailModel.statementOption || (this.baccnService.detailModel.statementOption && this.baccnService.detailModel.statementOption === '增值税小规模纳税人')) {
      this.billingForm.removeControl('StateValForm');
    }
    this.baccnService.checkBillingAndShippingForms.subscribe((check) => {
      if (check) {
        this.validateBillingForm(true);
      }
    });
  }
  //Scroll to certain section
  ngAfterViewInit() {
    try {
      if (this.fragment) {
        const fragment = this.fragment;
        setTimeout(() => {
          const top: any = document.querySelector('#' + fragment);
          window.scrollTo(0, top.offsetTop);
        }, 1000);

      }
    } catch (e) { }
  }
  getNatureOthersForm(isAllow) {
    let NatureOthersForm = null;
    NatureOthersForm = new FormGroup({
      'businessNatureOther': new FormControl(this.baccnService.detailModel.businessNatureOther, Validators.required)
    })
    return NatureOthersForm;
  }


  getbillvalform(isAllow) {
    let billvalform = null;
    billvalform = new FormGroup({
      'billingEnterReason': new FormControl(this.baccnService.detailModel.billingEnterReason, Validators.required),
      'billingAddress': new FormControl(this.baccnService.detailModel.billingAddress, Validators.required),
      'postalCode2': new FormControl(this.baccnService.detailModel.postalCode2, [Validators.required, Validators.maxLength(6)])
    })
    return billvalform;
  }


  getStateValForm(isAllow) {
    let StateValForm = null;
    StateValForm = new FormGroup({
      'billingEmail1': new FormControl(this.baccnService.detailModel.billingEmail1, [Validators.required, Validators.pattern(this.emailPattern)]),
      'billingEmail2': new FormControl(this.baccnService.detailModel.billingEmail2, Validators.pattern(this.emailPattern))
    })
    return StateValForm;
  }
  getshipvalform(isAllow) {
    let shipvalform = null;
    shipvalform = new FormGroup({
      'shippingAddress': new FormControl(this.baccnService.detailModel.shippingAddress, Validators.required),
      'postalCode3': new FormControl(this.baccnService.detailModel.postalCode3, [Validators.required, Validators.maxLength(6)])
    })
    return shipvalform;
  }




  ChangestatementOption() {
    if (this.billingForm.get('statementOption').value === "增值税小规模纳税人") {
      this.billingForm.removeControl('StateValForm');
    }
    else {
      this.billingForm.addControl('StateValForm', this.getStateValForm(1));
    }
  }
  ChangebillingOption() {
    if (this.billingForm.get('billingOption').value === '是') {
      this.billingForm.removeControl('BillValForm');
    }
    else {
      this.billingForm.addControl('BillValForm', this.getbillvalform(1));
    }
  }
  ChangepickupOption() {
    if (this.contactForm.get('pickupOption').value === '是') {
      this.contactForm.removeControl('ShipValForm');
    }
    else {
      this.contactForm.addControl('ShipValForm', this.getshipvalform(1));
    }
  }

  validateContinue() {
    if (!this.contactForm.get('pickupOption').value || this.contactForm.get('pickupOption').value === '是') {
      this.contactForm.removeControl('ShipValForm');
    }
    
    if (this.contactForm.valid) {
      this.validForm = true;
      this.submitted = true;
      const cntFrm = this.validateContactForm(true);
      if (cntFrm == true)
        this.bothvalidForms = true;
      else
        this.bothvalidForms = false;
      if (!cntFrm) {
        document.getElementById('errorModal_ID').click();
      }
    }
    else {
      this.markFormGroupTouched(this.contactForm);
      document.getElementById('errorModal_ID').click();
    }
  }
  validBillForm: boolean = false;

  validateReview() {

    if (!this.billingForm.get('billingOption').value || this.billingForm.get('billingOption').value === '是') {
      this.billingForm.removeControl('BillValForm');
    }
    if (!this.billingForm.get('statementOption').value || this.billingForm.get('statementOption').value === "增值税小规模纳税人") {
      this.billingForm.removeControl('StateValForm');
    }
    if (this.contactForm.valid) {
      this.submitted = true;
      this.validateContactForm(true);
      const bilFrm = this.validateBillingForm(true);
      if (!bilFrm) {
        document.getElementById('errorModal_ID').click();
      }
      if (bilFrm == true && this.contactForm) {
        this.validBillForm = true;
        this.baccnService.detailModel.isNotContinueRequired = true;
        this.router.navigate(['/review']);
      }

      if (!this.isBillingFormValidFlag && !this.isContactFormValidFlag) {
        this.formsChecked = false;
        this.markFormGroupTouched(this.billingForm);
        return;
      } else {
        this.formsChecked = true;
        this.baccnService.detailModel.isNotContinueRequired = true;
        this.router.navigate(['/review']);
      }
    }
    else {
      this.markFormGroupTouched(this.contactForm);
      document.getElementById('errorModal_ID').click();
    }
  }
  private markFormGroupTouched(formGroup: FormGroup) {
    (<any>Object).values(formGroup.controls).forEach(control => {
      control.markAsTouched();

      if (control.controls) {
        this.markFormGroupTouched(control);
      }
    });
  }
  validateContactForm(data: any) {
    if (data === true) {
      if (this.contactForm.valid === true) {
        this.baccnService.isContactFormValid.emit(true);
        this.baccnService.detailModel.title = this.contactForm.get('title').value;
        this.baccnService.detailModel.userName = this.contactForm.get('userName').value;
        this.baccnService.detailModel.mobileNumber1 = this.contactForm.get('mobileNumber1').value;
        this.baccnService.detailModel.mobileNumber2 = this.contactForm.get('mobileNumber2').value;
        this.baccnService.detailModel.email = this.contactForm.get('email').value;
        this.baccnService.detailModel.designation = this.contactForm.get('designation').value;
        this.baccnService.detailModel.phoneNumber = this.contactForm.get('phoneNumber').value;


        this.baccnService.detailModel.companyNameCN = this.contactForm.get('companyNameCN').value;
        this.baccnService.detailModel.companyNameEN = this.contactForm.get('companyNameEN').value;

        this.baccnService.detailModel.taxPayerID = this.contactForm.get('taxPayerID').value;
        this.baccnService.detailModel.businessType = this.contactForm.get('businessType').value;
        this.baccnService.detailModel.businessNature = this.contactForm.get('businessNature').value;

        this.baccnService.detailModel.provinceList = this.contactForm.get('provinceList').value;
        this.baccnService.detailModel.companyAddress = this.contactForm.get('companyAddress').value;
        this.baccnService.detailModel.postalCode1 = this.contactForm.get('postalCode1').value;

       
        this.baccnService.detailModel.pickupOption = this.contactForm.get('pickupOption').value;
       
        this.baccnService.detailModel.shippingAddress = this.contactForm.get('ShipValForm') ? this.contactForm.get('ShipValForm.shippingAddress').value : '';

        this.baccnService.detailModel.postalCode3 = this.contactForm.get('ShipValForm') ? this.contactForm.get('ShipValForm.postalCode3').value : null;
        this.baccnService.detailModel.businessNatureOther = this.contactForm.get('NatureOthersForm') ? this.contactForm.get('NatureOthersForm.businessNatureOther').value : null;

      } else {
        this.baccnService.isContactFormValid.emit(false);
      }
    }
    return this.contactForm.valid;
  }

  validateBillingForm(data: any) {
    if (data === true) {
      if (this.billingForm.valid === true) {
        this.baccnService.isBillingFormValid.emit(true);
        this.baccnService.detailModel.bankName = this.billingForm.get('bankName').value;
        this.baccnService.detailModel.bankACNumber = this.billingForm.get('bankACNumber').value;
        this.baccnService.detailModel.billingEmail1 = this.billingForm.get('StateValForm') ? this.billingForm.get('StateValForm.billingEmail1').value : null;
        this.baccnService.detailModel.billingEmail2 = this.billingForm.get('StateValForm') ? this.billingForm.get('StateValForm.billingEmail2').value : null;

        this.baccnService.detailModel.shippingNeeds = this.billingForm.get('shippingNeeds').value;
        this.baccnService.detailModel.taxTypeOption = this.billingForm.get('taxTypeOption').value;
        this.baccnService.detailModel.statementOption = this.billingForm.get('statementOption').value;
        this.baccnService.detailModel.billingCheckbox = this.billingForm.get('billingCheckbox').value;
        this.baccnService.detailModel.shippingCheckbox = this.billingForm.get('shippingCheckbox').value;

        this.baccnService.detailModel.billingOption = this.billingForm.get('billingOption').value;
        this.baccnService.detailModel.billingEnterReason = this.billingForm.get('BillValForm') ? this.billingForm.get('BillValForm.billingEnterReason').value : '';
        this.baccnService.detailModel.billingAddress = this.billingForm.get('BillValForm') ? this.billingForm.get('BillValForm.billingAddress').value : '';

        this.baccnService.detailModel.postalCode2 = this.billingForm.get('BillValForm') ? this.billingForm.get('BillValForm.postalCode2').value : null;
      } else {
        this.baccnService.isBillingFormValid.emit(false);
      }
    }
    return this.billingForm.valid;
  }



  onSubmit() {
    if (this.contactForm.status == "VALID")
      this.validForm = true;
    this.router.navigate(['/review']);
  }

  selectedBusinessNature: string = '';
  ngOnInit() {
    this.showhide = false;
    this.selectedBusinessNature = this.baccnService.detailModel.businessNature;
    if (this.selectedBusinessNature == "其他(请注明)") {
      this.natureOther(this.selectedBusinessNature);     
    } else {
      this.contactForm.removeControl('NatureOthersForm');
      this.showbusinessNatureOther = false;
    }

    if (this.billingForm.get('billingOption').value !== '是') {
      this.billingForm.addControl('BillValForm', this.getbillvalform(1));
    }
    if (this.billingForm.get('statementOption').value === "增值税小规模纳税人") {
      this.billingForm.removeControl('StateValForm');
    }
    if (this.contactForm.get('pickupOption').value === '是') {
      this.contactForm.removeControl('ShipValForm');
    }

  }

  showbusinessNatureOther: boolean = false;
  natureOther(evt) {
    // this.billingForm.removeControl('NatureOthersForm');
    if (evt == "其他(请注明)") {

      this.showbusinessNatureOther = true;
      this.selectedBusinessNature = "";
      this.contactForm.addControl('NatureOthersForm', this.getNatureOthersForm(1));
    } else {
      this.contactForm.removeControl('NatureOthersForm');
      this.showbusinessNatureOther = false;
    }
  }


  //Help text
  hlpMob1: boolean = false;
  hlpMob2: boolean = false;
  hlpTax: boolean = false;
  hlpbType: boolean = false;
  hlpbNature: boolean = false;
  hlpcCity: boolean = false;
  hlpbCity: boolean = false;
  hlppCity: boolean = false;
  hlptTax: boolean = false;
  hlpsNeed: boolean = false;
  enableHelptext(helptext: string) {
    if (helptext == 'hlpMob1') {
      this.hlpMob1 = !this.hlpMob1;
    } else if (helptext == 'hlpMob2') {
      this.hlpMob2 = !this.hlpMob2;
    } else if (helptext == 'hlpTax') {
      this.hlpTax = !this.hlpTax;
    } else if (helptext == 'hlpbType') {
      this.hlpbType = !this.hlpbType;
    } else if (helptext == 'hlpbNature') {
      this.hlpbNature = !this.hlpbNature;
    } else if (helptext == 'hlpcCity') {
      this.hlpcCity = !this.hlpcCity;
    } else if (helptext == 'hlpbCity') {
      this.hlpbCity = !this.hlpbCity;
    } else if (helptext == 'hlppCity') {
      this.hlppCity = !this.hlppCity;
    } else if (helptext == 'hlptTax') {
      this.hlptTax = !this.hlptTax;
    } else if (helptext == 'hlpsNeed') {
      this.hlpsNeed = !this.hlpsNeed;
    }
  }

}