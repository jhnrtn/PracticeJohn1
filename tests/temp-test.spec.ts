
import {test} from '@playwright/test'
import{LoginPage} from '../Pages/LoginPage'

test.skip('Logintest',async({page})=>{
    const loginpage=new LoginPage(page)
    await loginpage.gotoOrangeHrm()
    await loginpage.loginOrangeHrm('Admin','@admin')
    







});