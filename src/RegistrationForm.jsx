import { TextField } from "@mui/material";
import {useState} from 'react';
function RegistrationForm (){
    //FullName,email,phone number,address,submit ,reset buton
    const [FullName,setFullName]=useState('');
    const [phonenumber,setphone]=useState('');
    const [email,setemail]=useState('');
    const [address,setaddress]=useState('');

    function handlesubmit(){
        //step1: check wheather all mandatory fields are entered
        if(!FullName){
            alert('please fill the all mandatory fields');
            return;
        }
        if(!phonenumber){
            alert('please fill all the mandatory fields');
            return;
        }
        if(!email){
            alert('please fill all the mandatory fields');
            return;
        }
        if(!address){
            alert('please fill all the mandatory fields');
            return;
        }
        //step2: store the form data in database 

        //step3: alert about successful submission
        alert(`thanks for registration.your details:
             fullname:${FullName}
             phonenumber:${phonenumber}
             email:${email}
             address:${address}!`);

        //step4: clear the form fields
        setFullName("");
        setphone("");
        setemail("");
        setaddress("");
    }

    return(
        <div>
        
            <form onSubmit={handlesubmit}>
            <TextField
            label="Full Name"
            value={FullName}
            onChange={(e) => setFullName(e.target.value)}
            fullWidth
            margin="normal"
            required
            />
            <TextField
            label="phone number"
            value={phonenumber}
            onChange={(e) => setphone(e.target.value)}
            fullWidth
            margin="normal"
            required
            />
            <TextField
            label="email"
            value={email}
            onChange={(e) => setemail(e.target.value)}
            fullWidth
            margin="normal"
            required
            />
            <TextField
            label="address"
            value={address}
            onChange={(e) => setaddress(e.target.value)}
            fullWidth
            margin="normal"
            required
            />
            <button type="submit" variant="contained" color="primary">
            submit
            </button>
            </form>
        </div>
        
    )
}
export default RegistrationForm;