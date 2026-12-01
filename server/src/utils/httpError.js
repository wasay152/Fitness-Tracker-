// throw httpError(404,'Not found')  → error middleware sends { message } with that status
export default (status,message)=>Object.assign(new Error(message),{status});
