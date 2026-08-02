import {test as baseTest} from '@playwright/test'
import { LoginPage } from '../Pages/LoginPage'

    type PomFixturestype=
    {
        loginpage:LoginPage
    }

      export const test =baseTest.extend<PomFixturestype>({
            loginpage:async({page},use)=>
            {

                //const loginpageobj=new LoginPage(page)
                //use(loginpageobj)
               // or
              await use(new LoginPage(page))


            }




        })