//const { text } = require('node:stream/consumers');
const { ExcelReader } = require('../utils/excelReader');

exports.Parentaddress = class Parentaddress {
    constructor(page) {
        this.page = page;
        //button 
        this.reset = page.getByRole('button', { name: 'Reset' });
        this.resetConfirm = page.getByRole('button', { name: 'Yes' });
        this.saveButton3 = page.getByRole('button', { name: 'Save & Next' });


        // Dropdowns / Selects

        this.AddressLine1 = page.locator('[name="formA.permanentAddressLine1"]');
        this.District = page.locator('select[name="formA.permanentDistrict"]');
        this.Taluka = page.locator('select[name="formA.permanentTaluka"]');
        this.Village = page.locator('select[name="formA.permanentVillage"]');

        this.Pincode = page.locator('input[name="formA.permanentPincode"]');

        this.Email = page.locator('[name="formA.parentEmail"]');
        this.Mobile = page.locator('[name="formA.parentMobileNo"]');

        this.SameAsPermanentAddress = page.getByRole('checkbox', { name: 'Same As Permanent Address' });

        this.saveButton = page.getByRole('button', { name: 'Save & Next' });

    }

    async fillPermanentAddressDetails() {
        const reader = new ExcelReader("./TestData/testdata.xlsx", 0);
        await this.page.waitForLoadState('networkidle');
        await this.resetForm();
        await this.confirmReset();

        await this.AddressLine1.fill(reader.getExcelData(9, 0));
        await this.page.waitForTimeout(1000);
        await this.selectDistrict('Kolhapur');
        await this.page.waitForTimeout(1000); // wait for taluka dropdown to load based on district and taluka selection
        await this.selectTaluka('Karvir');
        await this.page.waitForTimeout(1000); // wait for village dropdown to load based on district and taluka selection
        await this.selectVillage('Beed');

        await this.Pincode.fill(reader.getExcelData(9, 1));
        await this.page.waitForTimeout(1000);
        await this.Email.fill(reader.getExcelData(9, 2));
        await this.Mobile.fill(reader.getExcelData(9, 3));

        await this.clickSaveButton2();
        await this.page.waitForTimeout(2000);



    }

    // action methods for filling address details
    async resetForm() {
        await this.reset.click();
    }


    async confirmReset() {
        await this.resetConfirm.waitFor({ state: 'visible' });
        await this.resetConfirm.click();
        await this.page.waitForLoadState('networkidle');
    }


    async enteraddressLine1(district) {
        await this.AddressLine1.fill(district);

    }

    async selectDistrict(district) {
        await this.District.selectOption({ label: district });
    }

    async selectTaluka(taluka) {
        await this.Taluka.selectOption({ label: taluka });
    }

    async selectVillage(village) {
        await this.Village.selectOption({ label: village });
    }

    async enterPincode(pincode) {
        await this.Pincode.fill(pincode);

    }



    async clickSameAsPermanentAddress() {
        await this.SameAsPermanentAddress.click();
    }

    async clickSaveButton2() {

        await this.saveButton.click();
        await this.page.waitForLoadState('networkidle');


    }
};

