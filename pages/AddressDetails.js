const path = require('path');
const { ExcelReader } = require('../utils/excelReader');

exports.AddressDetailsPage = class AddressDetailsPage {
    constructor(page) {
        this.page = page;

        // Buttons
        this.reset = page.getByRole('button', { name: 'Reset' });
        this.resetConfirm = page.getByRole('button', { name: 'Yes' });
        this.saveButton = page.getByRole('button', { name: 'Save & Next' });

        // Fields
        this.addressLine1 = page.locator('[name="formA.permanentAddressLine1"]');
        this.district = page.locator('select[name="formA.permanentDistrict"]');
        this.taluka = page.locator('select[name="formA.permanentTaluka"]');
        this.village = page.locator('select[name="formA.permanentVillage"]');
        this.pincode = page.locator('input[name="formA.permanentPincode"]');

        this.sameAsPermanentAddress = page.getByRole('checkbox', { name: 'Same As Permanent Address' });
    }

    async fillPermanentAddressDetails() {
        const reader = new ExcelReader(path.join(__dirname, '..', 'TestData', 'testdata.xlsx'), 0);
        await this.page.waitForLoadState('networkidle');
        await this.resetForm();
        await this.confirmReset();   
         
        await this.page.waitForTimeout(1000); // wait for 1 second to ensure the form is reset before proceeding
        await this.addressLine1.fill(reader.getExcelData(5, 0));
        await this.page.waitForTimeout(2000); // wait for district dropdown to become visible after filling address line 1
        await this.selectDistrict('Kolhapur');
        await this.taluka.waitFor({ state: 'visible' });

        await this.selectTaluka('Karvir');
        await this.village.waitFor({ state: 'visible' });

        await this.selectVillage('Beed');

        await this.pincode.fill(reader.getExcelData(5, 1));

        await this.clickSaveButton();
    }

    async resetForm() {
        await this.reset.click();
    }

    async confirmReset() {
        await this.resetConfirm.waitFor({ state: 'visible' });  
        await this.resetConfirm.click();    
        await this.page.waitForLoadState('networkidle');
    }

    async enterAddressLine1(address) {
        await this.addressLine1.fill(address);
    }

    async selectDistrict(district) {
        await this.district.selectOption({ label: district });
    }

    async selectTaluka(taluka) {
        await this.taluka.selectOption({ label: taluka });
    }

    async selectVillage(village) {
        await this.village.selectOption({ label: village });
    }

    async enterPincode(pincode) {
        await this.pincode.fill(pincode);
    } 

    async clickSameAsPermanentAddress() {
        await this.sameAsPermanentAddress.check();
    }

    async clickSaveButton() {
        await this.saveButton.waitFor({ state: 'visible' });
        await this.saveButton.click();
        await this.page.waitForLoadState('networkidle');
    }
};




