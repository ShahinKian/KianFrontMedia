export function tenantAllowed(configured:boolean,resolvedTenant:string|null,requestedTenant:string|undefined){
 return !configured||(!!resolvedTenant&&!!requestedTenant&&resolvedTenant.toLowerCase()===requestedTenant.toLowerCase());
}
export function trustedCoverUrl(raw:unknown,hosts:string):string|null{
 if(typeof raw!=="string"||raw.length>4096)return null;
 try{const u=new URL(raw);const allowed=hosts.split(",").map(x=>x.trim().toLowerCase()).filter(Boolean);return u.protocol==="https:"&&!u.port&&!u.username&&!u.password&&!u.hash&&!!u.search&&allowed.includes(u.hostname)?u.href:null}catch{return null}
}
