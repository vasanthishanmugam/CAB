import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { BaccnService } from '../../service/baccn.service';
import { Router } from '@angular/router';
import { FormControl, Validators, FormGroup, FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-completion',
  templateUrl: './completion.component.html',
  styleUrls: ['./completion.component.css']
})
export class CompletionComponent implements OnInit {

  @Input() rating: number;
  @Output() ratingClick: EventEmitter<any> = new EventEmitter<any>();

  feedbackform: FormGroup;
  feedback: string;
  refNum: string;

  constructor(private baccnService: BaccnService, private router: Router, private fb: FormBuilder) { 

    this.feedbackform = this.fb.group({
      feedback: [''],
      ratingVal: ['']
    });

  }

  public disableCommentsection:string = "No";
  ngOnInit() {
    window.scrollTo(0, 0); 
    this.feedbackform.get('feedback').disable(); 
    this.refNum = this.baccnService.detailModel.refNum;
  }

  onClick(rating: number): void {
    this.rating = rating;
    this.ratingClick.emit({
      rating: rating
    });
    this.feedbackform.get('ratingVal').setValue(rating);
    
    this.allowSubmit = true;
    this.buttonIsDisabled = false;
    this.commentIsDisabled = false;
    this.feedbackform.get('feedback').enable();
  }
  

  buttonIsDisabled:boolean = true;
  commentIsDisabled:boolean = true;
  allowSubmit :boolean=false;
    
    sendFeedback(){
      //console.warn(this.feedbackform.value);
      this.disableCommentsection='yes';
      let userFeedback = this.feedbackform.get('feedback').value
      let thankYou = {
        "tran_id":this.refNum,
        "feedbackRate": this.rating,
        "feedbackComment": userFeedback
      }

      //Thank you email
       this.baccnService.thankYouEmail(thankYou)
        .subscribe(resp => {
          console.log(resp, "result");
        },
        error => {
          console.log(error, "error");
        })
    }

}