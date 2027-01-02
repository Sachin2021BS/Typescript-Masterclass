enum Role {
    admin = 101,
    tester, // next one will be 102
    developer // by default // next one will be 103
}

const roleName: Role = Role.admin

console.log(roleName);
console.log(typeof roleName);
console.log(Role);
console.log(typeof Role);

// with type aliasing
console.log('THIS IS EXAMPLE FOR TYPE ALIASING');

type Browser = 'CHROME' | 'FIREFOX' | 'SAFARI'

function launchBrowser(browser:Browser):void{
    console.log(`Launching the bowser ${browser}`);
}
launchBrowser('FIREFOX')
console.log('-'.repeat(20));

// with Enum
console.log('THIS IS EXAMPLE FOR ENUM');
enum BrowserInfo {
    CHROME = 'CHROME',
    FIREFOX = 'FIREFOX',
    SAFARI = 'SAFARI'
}

function launchBrowserInfo(browser:BrowserInfo):void{
    console.log(`Launching the bowser ${browser}`);
}
launchBrowserInfo(BrowserInfo.SAFARI)







