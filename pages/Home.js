exports.HomePage = class HomePage { 
  constructor(page) { 
    this.page = page; 
    this.sjsdButton = page.locator("//div[@class='rightpanel']//*[text()='Social Justice and Special Assistance Department' or text()='सामाजिक न्याय व विशेष सहाय्य विभाग']"); 
    this.notification = page.getByRole('button', { name: 'Close this dialog' }); 
    this.englishbtn = page.locator("//*[@class='btn btn-outline-light btn-sm rounded-2 ']"); 
    this.applicantinfotab = page.getByText('Applicant Info'); 
    this.personaldetailTab = page.locator("//a[normalize-space()='Personal Details']"); 
    }
    async openDepartment() { 
      await this.page.waitForLoadState('networkidle');        
      await this.sjsdButton.waitFor({ state: 'visible' }); 
      await this.sjsdButton.click(); 
      await this.page.waitForLoadState('networkidle');
      await this.notification.waitFor({ state: 'visible' }); 
      await this.notification.click(); 
      await this.englishbtn.waitFor({ state: 'visible' }); 
      await this.englishbtn.click(); 
      await this.applicantinfotab.waitFor({ state: 'visible' }); 
      await this.applicantinfotab.click(); 
      await this.personaldetailTab.waitFor({ state: 'visible' }); 
      await this.personaldetailTab.click(); 
      
    } 
  };