import path from 'node:path';
export const BASE='/replica-casebook-portfolio/';
export const isDrivePath=value=>/^[A-Za-z]:[\\/]/.test(value)||value.startsWith('\\\\');
export function sanitize(value){
 if(Array.isArray(value))return value.map(sanitize);
 if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([key,v])=>[key,sanitize(v)]));
 if(typeof value!=='string')return value;
 if(isDrivePath(value))return path.win32.basename(value);
 return value.replaceAll('/book-preview/',BASE);
}
export function assertPublishable(value,label='text'){
 const secret=/-----BEGIN [^-\r\n]*PRIVATE KEY-----|\bgh[pousr]_[A-Za-z0-9]{15,}\b|\bgithub_pat_[A-Za-z0-9_]{15,}\b/;
 const machine=/(?:^|[^A-Za-z])[A-Za-z]:[\\/](?:Users|workspace)[\\/]|\\\\[^\\\s]+\\/i;
 if(secret.test(value)||machine.test(value))throw Error('Private material in '+label);
}
export function safeAsset(url){
 if(!url.startsWith(BASE)||url.includes('..')||/[?#\\]/.test(url))throw Error('Unexpected asset path');
 return url.slice(BASE.length);
}
