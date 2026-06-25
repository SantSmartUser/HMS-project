import { test } from '@playwright/test';
import { LoginPage } from '../pages/Login.js';
import { CommonPage } from '../pages/CommonPage.js';
import { HomePage } from '../pages/Home.js';
import { ApplicantDetailsPage } from '../pages/ApplicantDetails.js';
import { AddressDetailsPage } from '../pages/AddressDetails.js';
import { Parentaddress } from '../pages/Parentaddress.js';
//import { CurrentQualificationPage } from '..pages/CurrentQulification.js';

test(`Login test for applicant `, async ({ page }) => {
  const login = new LoginPage(page);
  await login.gotoLoginPage();
  await login.login('Anjali_22','Password@123');

  const commonpage = new CommonPage(page);
  await commonpage.fitercommanpage ();
 
  const home = new HomePage(page);
  await home.openDepartment();

  const applicantPage = new ApplicantDetailsPage(page);
  await applicantPage.fillApplicantDetails();

  const addressPage = new AddressDetailsPage(page);
  await addressPage.fillPermanentAddressDetails();

  const parentAddressPage = new Parentaddress(page);
  await parentAddressPage.fillPermanentAddressDetails();

   
});
