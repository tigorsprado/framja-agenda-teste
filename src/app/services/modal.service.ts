import { Injectable, TemplateRef } from '@angular/core';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';


@Injectable({
  providedIn: 'root'
})
export class ModalService {

  
  private modalRef?: BsModalRef;

  constructor(private modalService: BsModalService) {}
 
  openModal(template: TemplateRef<any>): BsModalRef {
    this.modalRef = this.modalService.show(template);
    return this.modalRef;
  }

}

