/* Pure helpers shared with the offline UI and tests. */
const ChemCore=(()=>{
function position(n){
 if(n===1)return [1,1];if(n===2)return [1,18];
 if(n<=10)return [2,n<=4?n-2:n+8];
 if(n<=18)return [3,n<=12?n-10:n];
 if(n<=36)return [4,n-18];
 if(n<=54)return [5,n-36];
 if(n<=56)return [6,n-54];
 if(n<=71)return [8,n-54];
 if(n<=86)return [6,n-68];
 if(n<=88)return [7,n-86];
 if(n<=103)return [9,n-86];
 return [7,n-100];
}
function comparisonPair(index){if(!Number.isInteger(index)||index<0||index>=118*117)throw Error("Invalid question");const a=Math.floor(index/117)+1;let b=index%117+1;if(b>=a)b++;return [a,b]}
function formulaMass(raw,weights){
 const str=raw.trim().replace(/[₀₁₂₃₄₅₆₇₈₉]/g,x=>"₀₁₂₃₄₅₆₇₈₉".indexOf(x));if(!str||str.length>80)throw Error("Enter a simple chemical formula");
 let i=0;
 function count(){let digits="";while(i<str.length&&/[0-9]/.test(str[i]))digits+=str[i++];if(digits&&(!/^[1-9][0-9]{0,3}$/.test(digits)))throw Error("Invalid subscript");return digits?Number(digits):1}
 function group(depth){if(depth>8)throw Error("Too many nested groups");let total=0,parts=0;
 while(i<str.length&&str[i]!==")"){if(str[i]==="("){i++;const m=group(depth+1);if(str[i]!==")")throw Error("Missing closing parenthesis");i++;total+=m*count()}else{const match=/^[A-Z][a-z]?/.exec(str.slice(i));if(!match||!Object.prototype.hasOwnProperty.call(weights,match[0]))throw Error("Unknown element or formula");i+=match[0].length;total+=weights[match[0]]*count()}parts++}
 if(!parts||!Number.isFinite(total)||total>1e12)throw Error("Invalid formula");return total}
 const mass=group(0);if(i!==str.length)throw Error("Unexpected closing parenthesis");return mass;
}
function validatePack(obj){
 if(!obj||obj.schema!==1||typeof obj.version!=="number"||!Number.isInteger(obj.version)||obj.version<1||!Array.isArray(obj.questions)||!obj.questions.length||obj.questions.length>1000)throw Error("Invalid study pack format");
 const ok=n=>Number.isInteger(n)&&n>=1&&n<=118;const questions=obj.questions.map(q=>{
 if(q&&q.type==="symbol"&&ok(q.atomicNumber))return {type:q.type,atomicNumber:q.atomicNumber};
 if(q&&q.type==="comparison"&&ok(q.atomicNumber)&&ok(q.otherAtomicNumber)&&q.atomicNumber!==q.otherAtomicNumber)return {type:q.type,atomicNumber:q.atomicNumber,otherAtomicNumber:q.otherAtomicNumber};
 throw Error("Unsupported study question");
 });
 return {schema:1,version:obj.version,questions}
}
function elementLocation(n){
 if(!Number.isInteger(n)||n<1||n>118)throw Error("Invalid atomic number");
 const [r,c]=position(n);
 return {period:r===8?6:r===9?7:r,group:r>=8?null:c};
}
return {position,elementLocation,comparisonPair,formulaMass,validatePack};
})();
if(typeof module!=="undefined")module.exports=ChemCore;
