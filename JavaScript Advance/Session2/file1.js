import {star} from './file3.js'   //named export
import movies from './file3.js'    //default export only single 

import * as code from './file2.js' //default import for multiple 

console.log(movies); 
console.log(star);
console.log(code.msg);
console.log(code.msg2);
code.film();




