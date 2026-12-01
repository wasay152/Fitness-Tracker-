import {Feedback,Notification} from '../models/index.js';
import {createCrud} from '../utils/crud.js';

export const {list,getOne,create,update,remove}=createCrud(Feedback,{
  search:['subject','message'],
  onCreate:d=>Notification.create({user:d.user,text:`Support request received: ${d.subject}`})
});
