import { Page,Locator } from '@playwright/test';

export class LoginPage
{
    readonly page:Page;
    readonly userNameInputbox:Locator;
    readonly passwordInputbox:Locator;
    readonly loginButton:Locator;
    constructor(page: Page)
    {
        this.page=page
        this.userNameInputbox=page.getByRole('textbox', { name: 'Username' })
        this.passwordInputbox=page.getByRole('textbox', { name: 'Password' })
        this.loginButton=page.getByRole('button', { name: 'Login' })


    }
      /**
       * to open url in the browser
       */
   async gotoOrangeHrm()
    {
      await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    }

/**
 * to login into Orange application
 * @param userName 
 * @param password 
 * 
 */
    async loginOrangeHrm(userName:string,password:string)
    {
            await this.userNameInputbox.fill(userName)
            await this.page.getByRole('textbox', { name: 'Password' }).fill(password)
            await this.page.getByRole('button', { name: 'Login' }).click()
    }


}