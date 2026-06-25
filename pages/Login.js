exports.LoginPage = class LoginPage {
  constructor(page) {
    this.page = page;

    this.userInput = page.locator('#UserName');
    this.passwordInput = page.locator('#Password');

    // Captcha input
    this.captcha = page.getByRole('textbox', { name: 'Enter code'});

    // Login button
    this.loginButton = page.getByRole('button', { name: 'Sign In to Portal'});
  }

  async gotoLoginPage() {
    await this.page.goto('https://testhms.mahaitgov.in');
  }

  async login(username, password) {
    await this.userInput.click();
    await this.userInput.fill(username);

    await this.passwordInput.click();
    await this.passwordInput.fill(password);

    await this.captcha.click();


    // await this.page.locator(this.userInput).click();
    // await this.page.locator(this.userInput).fill(username);
    // await this.page.locator(this.passwordInput).click();
    //await this.page.locator(this.passwordInput).fill(password);

    //await this.page.locator(this.captcha).click();
                
       
    // Manually enter captcha during the pause
    await this.page.waitForTimeout(15000);
          
    await this.loginButton.click();

     await this.page.waitForLoadState('networkidle');
  }
};