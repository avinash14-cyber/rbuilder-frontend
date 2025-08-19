import React from 'react'
import { FaFile } from "react-icons/fa6";
import { FaFileDownload } from "react-icons/fa";
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
const ResumeGenerator = () => {
  return (
    <div>
      <div className="row d-flex justify-content-evenly">
        <h3 className='text-center my-5'>Create a job wining resume in minutes</h3>
        <div className="col-4 shadow p-5 text-center">
          <FaFile />
          <h4>Add your information</h4>
          <p>Add pre-written examples to each section</p>
           <h5>Step 1</h5>        
        </div>
        <div className="col-4 shadow p-5 text-center">
          <FaFileDownload />

          <h4>Download your Resume</h4>
          <p>Download and start applying</p>
          <h5>Step 2</h5>
        </div>
<div className='d-flex justify-content-center mb-5'>
  <Link to={"/form"}>
             <Button  sx={{backgroundColor:'rgb(53,4,99)'}} variant="contained">Lets Start</Button>
    
  </Link>   
</div>   </div>
    </div>
  )
}

export default ResumeGenerator