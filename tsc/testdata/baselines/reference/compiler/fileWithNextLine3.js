//// [tests/cases/compiler/fileWithNextLine3.ts] ////

//// [fileWithNextLine3.ts]
// The nextline (0x85) after return should be reported as an invalid character.
return0; 

//// [fileWithNextLine3.js]
"use strict";
// The nextline (0x85) after return should be reported as an invalid character.
return ;
0;
