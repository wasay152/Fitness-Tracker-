import {Reminder} from '../models/index.js';
import {createCrud} from '../utils/crud.js';

export const {list,getOne,create,update,remove}=createCrud(Reminder,{search:['title']});
