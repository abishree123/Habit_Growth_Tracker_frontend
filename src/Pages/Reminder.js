
import {useParams} from "react-router-dom"
const Reminder=()=>{
    const {remId} = useParams();
    console.log(remId);

    return(
        <div>
            <h1> Reminder page {remId}</h1>
            
        </div>
    );
};
export default Reminder;