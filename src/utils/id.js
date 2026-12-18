

export const novoId=()=>{const c=window.crypto;if(c&&c.randomUUID)return c.randomUUID();
 if(c&&c.getRandomValues)return Array.from(c.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,"0")).join("");
 return Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,12)};
