
import {useOutletContext} from "react-router-dom";
const Login=()=>{         
    const {data} = useOutletContext();
    console.log(data);    

    return(
         
        <div>
            <h1> Login page</h1>
        </div>
    );
};
export default Login;