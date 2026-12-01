export const dayKey=d=>new Date(d).toLocaleDateString('en-CA'); // YYYY-MM-DD (local time)
export const sumBy=(arr,k)=>arr.reduce((s,x)=>s+(+x[k]||0),0);
