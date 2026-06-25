//const { text } = require('node:stream/consumers');
const { ExcelReader } = require('../utils/excelReader');

exports.ApplicantDetailsPage = class ApplicantDetailsPage {
  constructor(page) {
    this.page = page;

    // Buttons
    this.reset = page.getByRole('button', { name: /Reset/i });
    this.resetConfirm = page.locator('button:has-text("Yes")');
   

    // Radio Buttons
    // this.applicantTypeRadio = page.getByLabel('New');
     this.servicetype = page.getByLabel('Hostel');
    // Dropdowns / Selects
    
    this.TypeOfCourse = page.locator('[name="hostelDetails.typeOfCourse"]');
    this.MaritalStatus = page.locator('[name="applicantDetails.applicantMaritalStatus"]');
    this.CasteCategory = page.locator('select[name="casteDetails.casteCategory"]');
    this.SubCasteDropdown = page.locator('.ant-select-selection-item');
    this.IssuingDistrict = page.locator('[name="casteDetails.casteDistrict"]');
    this.IssuingAuthority = page.locator('[name="casteDetails.issuingAuthority"]');

    // Text Inputs
    this.FatherNameInput = page.getByRole('textbox', { name: 'Enter Father Name' });
    this.MotherNameInput = page.getByRole('textbox', { name: 'Enter Mother Name' });
    this.CertificateNumber = page.locator('[name="casteDetails.casteCertificateNumber"]');
    this.ApplicantNameInput = page.locator('[name="casteDetails.casteApplicantName"]');
   

    this.IssueDate = page.getByRole('textbox', { name: 'Select Date' });
    this.DomicileChecked = page.locator("input[value='1'][name='domicileDetails.isMaharastraDomicile']");
    this.DomicileCertificateNo = page.locator('[name="domicileDetails.domicileCertificateNo"]');
    this.IssuingAuthority2 = page.locator('[name="domicileDetails.domicileIssueAuthority"]');
     this.saveButton1 =  page.getByRole('button', { name: 'Save' });
  }

  // ------------------------------
  // Main Flow
  // ------------------------------
  async fillApplicantDetails() {
    const reader = new ExcelReader("./TestData/testdata.xlsx", 0);

    await this.page.waitForLoadState('networkidle');

    await this.resetForm();
    await this.confirmReset();

    //await this.selectApplicantType();
    await this.page.waitForTimeout(1000); // wait for 1 second to ensure the form is reset before proceeding
     await this.selectServiceType();
    //await this.TypeOfCourse.waitFor({ state: 'visible' });
    await this.page.waitForTimeout(1000); // wait for course type to become visible after selecting service type
    //await this.selectCourseType('Professional Course');
    await this.selectMaritalStatus('Married');

    await this.enterFatherName(reader.getExcelData(1, 0));
    await this.enterMotherName(reader.getExcelData(1, 1));

    await this.selectCasteCategory('Scheduled Caste (SC)');
    await this.page.waitForTimeout(1000); // wait for subcaste to load based on caste category selection
    
    await this.selectSubCaste(); // robust dynamic wait
    // await this.page.waitForTimeout(2000); 

    await this.enterCertificateNumber(reader.getExcelData(1, 2));
    
    await this.selectIssuingDistrict('Pune');
    await this.enterApplicantName(reader.getExcelData(1, 3));
    await this.selectIssuingAuthority('Sub Divisional Officer (SDO)');
    
    await this.selectDate(reader.getExcelData(1, 4));

    await this.selectDomicileOfMaharashtra();

    await this.enterDomicileCertificateNumber(reader.getExcelData(1, 5));
    await this.selectDomicileIssuingAuthority('Sub Divisional Officer (SDO)');
    
    await this.clickSaveButton1();
    await this.page.waitForLoadState('networkidle'); // ensure all network activity is complete after saving  
    //await this.page.waitForTimeout(2000);
  }

  // ------------------------------
  // Reset Form
  // ------------------------------
  async resetForm() {
    await this.reset.waitFor({ state: 'visible' });
    await this.reset.click();
  }

  async confirmReset() {
    await this.resetConfirm.waitFor({ state: 'visible' });
    await this.resetConfirm.click();
  }

  // ------------------------------
  // Applicant Type
  // ------------------------------
  async selectApplicantType() {
    await this.applicantTypeRadio.waitFor({ state: 'visible' });
    await this.page.waitForTimeout(1000); // wait for 1 second to ensure the radio button is interactable  
    await this.applicantTypeRadio.check();

  }

 
    
  // ------------------------------
  // Course and Marital Status
  // ------------------------------
  async selectServiceType() {
    await this.servicetype.waitFor({ state: 'visible' });
    await this.page.waitForTimeout(1000); // wait for 1 second to ensure the radio button is interactable
    await this.servicetype.check();
  } 
  
  
  async selectCourseType(course) {
    await this.TypeOfCourse.selectOption({ label: course });
  }

  async selectMaritalStatus(status) {
    await this.MaritalStatus.selectOption({ label: status });
  }

  // ------------------------------
  // Names
  // ------------------------------
  async enterFatherName(name) {
    await this.FatherNameInput.fill(name);
  }

  async enterMotherName(name) {
    await this.MotherNameInput.fill(name);
  }

  async enterApplicantName(name) {
    await this.ApplicantNameInput.fill(name);
  }

  // ------------------------------
  // Caste / SubCaste
  // ------------------------------
  async selectCasteCategory(category) {
    await this.CasteCategory.selectOption({ label: category });
  }

  async selectSubCaste() {
  
  await this.SubCasteDropdown.click(); // Open the dropdown
  await this.page.keyboard.type('11 Chambhar'); // Type the desired option text
  await this.page.locator('text=11 Chambhar').click();// Wait for options to filter based on input
 // await this.page.keyboard.press('Enter');  
    
  
}
  async enterCertificateNumber(number) {
  
    await this.CertificateNumber.fill(number);
  }


  async selectIssuingDistrict(district) {
    
    await this.IssuingDistrict.selectOption({ label: district });
  }

  async selectIssuingAuthority(authority) {
    await this.IssuingAuthority.selectOption({ label: authority });
  }

  async selectDate(date) {
    await this.IssueDate.click();
    await this.IssueDate.fill(date);
    
    await this.IssueDate.press('Enter');
    //await this.page.waitForTimeout(2000);
  
}
  
   // ------------------------------
  // Domicile
  // ------------------------------
  async selectDomicileOfMaharashtra() {
    await this.DomicileChecked.waitFor({ state: 'visible' });
    await this.DomicileChecked.click({ force: true });
  }

  async enterDomicileCertificateNumber(number) {
    await this.DomicileCertificateNo.fill(number);
  }
  
  async selectDomicileIssuingAuthority(authority) {
    await this.IssuingAuthority2.selectOption({ label: authority });
  }

  // ------------------------------
  // Save
  // ------------------------------
  async clickSaveButton1() {
      await this.saveButton1.waitFor({ state: 'visible' });
      await this.saveButton1.click(); 
      await this.page.waitForLoadState('networkidle'); // wait for any network activity to finish after saving      
      
    }
};