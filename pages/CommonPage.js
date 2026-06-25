exports.CommonPage = class CommonPage {

constructor(page){

this.page = page;
this.category = page.locator('span:has-text("Select Category")');
this.caste = page.locator('span:has-text("Select Caste")');
this.income = page.locator('input.form-control');
this.district =page.locator('span:has-text("Select District")');
this.Taluka  = page.locator('span:has-text("Select Taluka")');
this.servicetype = page.locator('span:has-text("Select Service Type")');
this.AcadamicYear = page.locator('span:has-text("Select Academic Year")');
this.ApplicantType = page.locator('checkbox', { name: 'New' });

this.applybutton = page.locator('button', { name: 'Apply Now' });

}

async fitercommanpage(){

await this.selectCategory('Scheduled Caste (SC)');
//await this.page.waitFortimeout(1000);
await this.selectcaste('11 Chambhar');
//await this.page.waitForTimeout(1000);
await this.EnterIncome('25000');
await this.selectdistrict('Pune');
await this.selectTaluka('Pune City');
//await this.page.waitForTimeout(1000);
await this.selectservicetype('Hostel(SJSA)');
//await this.page.waitForTimeout(1000);
await this.selectAcademicYear('2026-2027');
await this.selectapplicanttype();
await this.applybutton(); 


} 
//action methods

async selectCategory(category1){
await this.category.click();    
await this.page.locator('.p-dropdown-item').filter({ hasText: category1 }).click();

}

async selectcaste(Caste){
//await this.caste.waitFor({ state: 'visible' });
await this.caste.click(); 
await this.page.locator('.p-dropdown-item').filter({ hasText: Caste }).click();
}

async EnterIncome(Income){
  //await this.income.waitFor({ state: 'visible' });
  await this.income.waitFor({ state: 'visible' });
  await this.income.fill('');
  await this.income.fill(String(Income));

}

async selectdistrict(District){
//await this.district.waitFor({ state: 'visible' });
await this.district.click();
await this.page.locator('.p-dropdown-item').filter({ hasText: District }).click();

}

async selectTaluka(taluka){
//await this.Taluka.waitFor({ state: 'visible' });  
await this.Taluka.click();    
await this.page.locator('.p-dropdown-item').filter({ hasText: taluka }).click();

}

async selectservicetype(Servicetype){
//await this.servicetype.waitFor({ state: 'visible' });  
await this.servicetype.click();    
await this.page.locator('.p-dropdown-item').filter({ hasText:Servicetype }).click();

}

async selectAcademicYear(academicyear){
//await this.AcadamicYear.waitFor({ state: 'visible' });  
await this.AcadamicYear.click();   
await this.page.locator('.p-dropdown-item').filter({ hasText:academicyear }).click();

}

async selectapplicanttype(){
await this.ApplicantType.check();

}

async clickApplyNow(){
await this.applybutton.click();

}

};