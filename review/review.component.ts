import { Component, OnInit } from '@angular/core';
import { BaccnService } from '../../service/baccn.service';
import { StringifyOptions } from 'querystring';
import { RouterModule, Routes, Router } from '@angular/router';

@Component({
  selector: 'app-review',
  templateUrl: './review.component.html',
  styleUrls: ['./review.component.css'],
})
export class ReviewComponent implements OnInit {
  title: string;
  fname: String;
  designation: string;
  email: string;
  land: string;
  mobileNumber1: string;
  mobileNumber2: string;

  cmpcn: string;
  cmpen: string;
  taxPayerID: string;
  bustype: string;
  busnature: string;
  businessNatureOther: string;
  cmpbil: string;
  cmpadr: string;

  cmppostal: string;
  bilreason: string;
  biladr: string;
  bilpostal: string;
  shippingAddress: string;
  shippostal: string;

  bankname: string;
  bankACNumber: string;
  emailid1: string;
  emailid2: string;
  shippingNeeds: string;

  billingCheckbox: string;
  shippingCheckbox: string;


  radioBilling: string;
  radioBilNo: string;
  taxTypeOption: string;
  statementOption: string;
  billingOption: string;
  pickupOption: string;
  provinceList: string;
  provinceBill: string;

  refNum: string;

  constructor(private baccnService: BaccnService, private router: Router) {

  }
  public data;
  ngOnInit() {
    window.scrollTo(0, 0);
    // contact
    this.title = this.baccnService.detailModel.title;
    this.fname = this.baccnService.detailModel.userName;
    this.designation = this.baccnService.detailModel.designation;
    this.email = this.baccnService.detailModel.email;
    this.mobileNumber1 = this.baccnService.detailModel.mobileNumber1;
    this.land = this.baccnService.detailModel.phoneNumber;
    this.mobileNumber2 = this.baccnService.detailModel.mobileNumber2;

    // company
    this.cmpcn = this.baccnService.detailModel.companyNameCN;
    this.cmpen = this.baccnService.detailModel.companyNameEN;
    this.taxPayerID = this.baccnService.detailModel.taxPayerID;
    this.bustype = this.baccnService.detailModel.businessType;
    this.busnature = this.baccnService.detailModel.businessNature;
    this.businessNatureOther = this.baccnService.detailModel.businessNatureOther;

    this.provinceList = this.baccnService.detailModel.provinceList;
    this.provinceBill = this.baccnService.detailModel.provinceBill;
    this.cmpadr = this.baccnService.detailModel.companyAddress;
    this.cmppostal = this.baccnService.detailModel.postalCode1;
    this.bilreason = this.baccnService.detailModel.billingEnterReason;
    this.biladr = this.baccnService.detailModel.billingAddress;
    this.billingOption = this.baccnService.detailModel.billingOption;
    this.pickupOption = this.baccnService.detailModel.pickupOption;
    this.bilpostal = this.baccnService.detailModel.postalCode2;
    this.shippingAddress = this.baccnService.detailModel.shippingAddress;
    this.shippostal = this.baccnService.detailModel.postalCode3;

    // Billing
    this.bankname = this.baccnService.detailModel.bankName;
    this.bankACNumber = this.baccnService.detailModel.bankACNumber;
    this.billingCheckbox = this.baccnService.detailModel.billingCheckbox;
    this.taxTypeOption = this.baccnService.detailModel.taxTypeOption;
    this.statementOption = this.baccnService.detailModel.statementOption;

    //Shipping
    this.shippingCheckbox = this.baccnService.detailModel.shippingCheckbox;
    this.shippingNeeds = this.baccnService.detailModel.shippingNeeds;
    this.refNum = this.baccnService.detailModel.refNum;
  }



  //Send data to backend
  gotoCompletion() {
    let register = {
      "bacCustomerInfoDTO":
      {
        "title": this.title,
        "userName": this.fname,
        "designation": this.designation,
        "email": this.email,
        "mobileNumber1": this.mobileNumber1,
        "mobileNumber2": this.mobileNumber2,
        "phoneNumber": this.land,
        "companyNameCN": this.cmpcn,
        "companyNameEN": this.cmpen,
        "taxPayerID": this.taxPayerID,
        "businessLicType": this.bustype,
        "businessNature": this.busnature,
        "businessNatureOtherTxt": this.businessNatureOther,
        "companyAddress": this.cmpadr,
        "companyProvince": this.provinceList,
        "companyCity": "Guangzhou",
        "companyPostalCode": this.cmppostal,
        "billingAddressFlag": this.billingCheckbox,
        "billingAddrReason": this.bilreason,
        "billingAddress": this.biladr,
        "billingProvince": this.provinceList,
        "billingCity": "Guangzhou",
        "billingPostalCode": this.bilpostal,
        "transprtnChargesFlag": this.billingCheckbox,
        "taxpayerType": this.taxTypeOption,
        "billingStmntDelivery": this.statementOption,
        "billingEmail1": this.emailid1,
        "billingEmail2": this.emailid2,
        "shippingWeekFlag": this.shippingCheckbox,
        "shippingNeedsText": this.shippingNeeds,
      },

    }

    this.baccnService.accountRegister(register)
      .subscribe(resp => {
        console.log(resp, "result");
        this.baccnService.detailModel.refNum = resp.refNum;
        this.router.navigate(['/completion']);
      },
        error => {
          console.log(error, "error");
        })


   /* let exitSurvey = {
      "noTime": false,
      "complicated": false,
      "needInfo": true,
      "other": true,
      "otherText": "OK",
      "name": 123445,
      "emailId": "Test@test.com"

    }


    //Exit survey
    this.baccnService.exitSurvey(exitSurvey)
      .subscribe(resp => {
        console.log(resp, "result");
        //this.router.navigate(['/completion']);
      },
        error => {
          console.log(error, "error");
        })*/

  }

  //Redirection to certain section of details page
  public gotoContact(): void {
    this.router.navigate(['/details'], { fragment: 'contactsection' });
  }
  public gotoCompany(): void {
    this.router.navigate(['/details'], { fragment: 'companysection' });
  }
  public gotoBilling(): void {
    this.router.navigate(['/details'], { fragment: 'billingsection' });
  }
  public gotoShipping(): void {
    this.router.navigate(['/details'], { fragment: 'shippingsection' });
  }

}