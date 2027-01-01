type TestResult = 'PASS' | 'FAIL' | 'SKIPPED'

function testcase(test:TestResult){
    if (test === 'PASS') {
        console.log('Test case Passed successfully');
    } else if (test === 'FAIL') {
        console.log('Test case Failed!!');
    } else if(test === 'SKIPPED') {
        console.log('Test case Skipped!');
    }
}

testcase('PASS')
testcase('SKIPPED')
testcase('FAIL')