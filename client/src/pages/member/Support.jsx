import Resource from '../../components/Resource';
import {dt} from '../../utils';

const Support=()=><Resource title="Support & Feedback" sub="Contact us, report issues or send feedback" path="feedback"
  fields={[{name:'subject',label:'Subject',required:1},{name:'message',label:'Message',type:'textarea',required:1}]}
  cols={[['subject','Subject'],['message','Message'],['status','Status',i=><span className="tag">{i.status}</span>],['createdAt','Sent',i=>dt(i.createdAt)]]}/>;

export default Support;
