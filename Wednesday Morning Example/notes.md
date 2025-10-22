# Error Message
We need to be able to read a stack trace when our code crashes: there are a few good starting points
to look at whenever your code crashes. Example stack trace:
```
C:\Users\EricSuminski\Desktop\Examples\Wednesday Morning Example\scope.js:21
console.log(anotherNum);
            ^

ReferenceError: anotherNum is not defined
    at Object.<anonymous> (C:\Users\EricSuminski\Desktop\Examples\Wednesday Morning Example\scope.js:21:13)
    at Module._compile (node:internal/modules/cjs/loader:1730:14)
    at Object..js (node:internal/modules/cjs/loader:1895:10)
    at Module.load (node:internal/modules/cjs/loader:1465:32)
    at wrapModuleLoad (node:internal/modules/cjs/loader:235:24)
    at Function.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:171:5) 
    at node:internal/main/run_main_module:36:49

Node.js v22.17.1
```
Some key resources to utilize to figure out what went wrong:
- `C:\Users\EricSuminski\Desktop\Examples\Wednesday Morning Example\scope.js:21` This long line tells us the file location of the error. In this case, it was the example js file run. Note at the end of the file path is a number: this number tells us the line that caused the issue in the file
- `console.log(anotherNum);` this tells us the place in the code that caused the error. Note in the example there is a little arrow pointing to where the issue actually occurs
- `ReferenceError: anotherNum is not defined` this line tells us what the issue actually is. In this case, the issue is a ReferenceError, caused by trying to access a variable out of scope. The message attached with the error will usually point you in the right direction of what is wrong