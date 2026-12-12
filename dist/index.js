"use strict";var n=function(a,r){return function(){try{return r||a((r={exports:{}}).exports,r),r.exports}catch(e){throw (r=0, e)}};};var u=n(function(y,t){
var s=require('@stdlib/ndarray-base-numel-dimension/dist'),q=require('@stdlib/ndarray-base-stride/dist'),d=require('@stdlib/ndarray-base-offset/dist'),o=require('@stdlib/ndarray-base-data-buffer/dist'),p=require('@stdlib/blas-ext-base-dapx/dist').ndarray,l=require('@stdlib/ndarray-base-ndarraylike2scalar/dist');function m(a){var r,e;return e=a[0],r=l(a[1]),p(s(e,0),r,o(e),q(e,0),d(e)),e}t.exports=m
});var x=require("path").join,c=require('@stdlib/utils-try-require/dist'),f=require('@stdlib/assert-is-error/dist'),g=u(),i,v=c(x(__dirname,"./native.js"));f(v)?i=g:i=v;module.exports=i;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
