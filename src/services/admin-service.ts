import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class AdminService {

  constructor(private http: HttpClient) { }

  // CESS

  getCessList() {
    return this.http.get(environment.API_URL + '/admin/getCess')
  }

  addCess(payload: any) {
    return this.http.post(environment.API_URL + '/admin/addCess', payload)
  }

  updateCess(payload: any) {
    return this.http.post(environment.API_URL + '/admin/updateCess', payload)
  }

  deleteCess(id: any) {
    return this.http.delete(environment.API_URL + '/admin/deleteCess/' + id)
  }

  // Surcharge 

  getSurchargeList() {
    return this.http.get(environment.API_URL + '/admin/getSurcharge')
  }

  addSurcharge(payload: any) {
    return this.http.post(environment.API_URL + '/admin/addSurcharge', payload)
  }

  updateSurcharge(payload: any) {
    return this.http.post(environment.API_URL + '/admin/updateSurcharge', payload)
  }

  deleteSurcharge(id: any) {
    return this.http.delete(environment.API_URL + '/admin/deleteSurcharge/' + id)
  }

  // New Rebate

  getRebateList() {
    return this.http.get(environment.API_URL + '/admin/getRebate')
  }

  addRebate(payload: any) {
    return this.http.post(environment.API_URL + '/admin/addRebate', payload)
  }

  updateRebate(payload: any) {
    return this.http.post(environment.API_URL + '/admin/updateRebate', payload)
  }

  deleteRebate(id: any) {
    return this.http.delete(environment.API_URL + '/admin/deleteRebate/' + id)
  }

  // Old Rebate

  getOldRebateList() {
    return this.http.get(environment.API_URL + '/admin/getOldRebate')
  }

  addOldRebate(payload: any) {
    return this.http.post(environment.API_URL + '/admin/addOldRebate', payload)
  }

  updateOldRebate(payload: any) {
    return this.http.post(environment.API_URL + '/admin/updateOldRebate', payload)
  }

  deleteOldRebate(id: any) {
    return this.http.delete(environment.API_URL + '/admin/deleteOldRebate/' + id)
  }

  // Old Slab

  getOldIncomeTaxList() {
    return this.http.get(environment.API_URL + '/admin/getOldIncomeTax')
  }

  addOldIncomeTax(payload: any) {
    return this.http.post(environment.API_URL + '/admin/addOldIncomeTax', payload)
  }

  updateOldIncomeTax(payload: any) {
    return this.http.post(environment.API_URL + '/admin/updateOldIncomeTax', payload)
  }

  deleteOldIncomeTax(id: any) {
    return this.http.delete(environment.API_URL + '/admin/deleteOldIncomeTax/' + id)
  }

  // New Slab

  getNewIncomeTaxList() {
    return this.http.get(environment.API_URL + '/admin/getIncomeTax')
  }

  addNewIncomeTax(payload: any) {
    return this.http.post(environment.API_URL + '/admin/addIncomeTax', payload)
  }

  updateNewIncomeTax(payload: any) {
    return this.http.post(environment.API_URL + '/admin/updateIncomeTax', payload)
  }

  deleteNewIncomeTax(id: any) {
    return this.http.delete(environment.API_URL + '/admin/deleteIncomeTax/' + id)
  }

  // Latest Update

  getLatestUpdateList() {
    return this.http.get(environment.API_URL + '/admin/getTop10LatestUpdate')
  }

  getAllLatestUpdates() {
    return this.http.get(environment.API_URL + '/admin/getLatestUpdate')
  }

  getLatestUpdateById(id: string) {
    return this.http.get(environment.API_URL + '/admin/getLatestUpdate/' + id)
  }

  addLatestUpdate(payload: any) {
    return this.http.post(environment.API_URL + '/admin/addLatestUpdate', payload)
  }

  updateLatestUpdate(payload: any) {
    return this.http.post(environment.API_URL + '/admin/updateLatestUpdate', payload)
  }

  deleteLatestUpdate(id: any) {
    return this.http.delete(environment.API_URL + '/admin/deleteLatestUpdate/' + id)
  }  

}
