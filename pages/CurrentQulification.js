
const { ExcelReader } = require('../utils/excelReader');
exports.CurrentQualificationPage = class CurrentQualificationPage {
    constructor(page) {
        this.page = page;     
    this.Institutedistrict= page.locator('[name="DistrictID"]');
    
    
    } 

   async fillQualificationDetails() {
   this.reader = new ExcelReader("./TestData/testdata.xlsx", 0);
   this.selectInstituteDistrict('Kolhapur');
    

}


async selectInstituteDistrict(district) {
    await this.Institutedistrict.selectOption({ label: district });

}

};