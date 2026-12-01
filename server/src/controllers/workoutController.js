import {Workout,Notification} from '../models/index.js';
import {createCrud} from '../utils/crud.js';

// list / getOne / create / update / remove  (search: name, tags, category, notes)
export const {list,getOne,create,update,remove}=createCrud(Workout,{
  search:['name','tags','category','notes'],
  onCreate:d=>Notification.create({user:d.user,text:`Workout completed: ${d.name} 💪`})
});
