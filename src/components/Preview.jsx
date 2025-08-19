import React, { useState } from 'react'
import { FaFileDownload } from "react-icons/fa";
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Edit from './Edit';
import { FaHistory } from "react-icons/fa";
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import {jsPDF} from 'jspdf';
import html2canvas from 'html2canvas';
import { addResumeHistoryAPI } from '../services/allAPIs';





const Preview = ({formData,setformData}) => {

   const [resumeID,setResumeID]=useState("")
   const [downloadStatus,setDownloadStatus]=useState(false)

    const { personalData, education, experience, skills, summary } = formData

    const[updateData,setUpdateData]=useState(false);// to pass updated data from child to parent
    const downloadPDF=async()=>{
      const input=document.getElementById("result")
      const canvas=await html2canvas(input,{scale:2})//Convert selected html element to screenshot
      const imgdata=canvas.toDataURL('image/png')
      //create pdf
      const pdf=new jsPDF("P","mm","a4")
      const pdfWidth=pdf.internal.pageSize.getWidth()
      const pdfHeight=(canvas.height*pdfWidth)/canvas.width
      pdf.addImage(imgdata,'PNG',0,0,pdfWidth,pdfHeight)
      pdf.save('resume.pdf')

      // adding resume history


      try{
        setDownloadStatus(true)
        const result =await addResumeHistoryAPI(formData)
        // console.log(result);
        setResumeID(result.data.id)
        
        
      }
      catch(err){
        console.log(err);
        
      }
    }
    console.log(resumeID);
    
  const handleUpdateData=(data)=>{
    setUpdateData(data);
  }
  return (
    <div>
     
        
     


      <Stack
  direction="row"
  spacing={2}
  sx={{
    justifyContent: "flex-end",
    alignItems: "center",
  }}
>
  {
    downloadStatus?
    (<Stack sx={{direction:'row'}}><Button>
         <FaFileDownload onClick={downloadPDF} className='fs-3'/>
        </Button>
        <Edit resumeID={resumeID} onUpdate={handleUpdateData} />
        <Link href={'./history'}>
          <Button>
           <FaHistory className='fs-3' />
          </Button>
        </Link></Stack>):( <Button>
         <FaFileDownload onClick={downloadPDF} className='fs-3'/>
        </Button>)
  }
  
</Stack>
 <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        '& > :not(style)': {
          m: 1,
          width: 700,
          // height: 700,
          padding:5,
          mt:5,
          borderRadius:2,
        },
      }}
    >

      <Paper elevation={3} id="result">
                 {
                  updateData?
                    <Typography align='center' variant="h3" gutterBottom>
        {updateData.personalData.name}
      </Typography>:
        <Typography align='center' variant="h3" gutterBottom>
        {formData.personalData.name}
      </Typography>
                 }

     {
      updateData?
       <Typography align='center' variant="subtitle1" color='#03a9f4' >
        {updateData.personalData.jobTitle}
      </Typography>:
       <Typography align='center' variant="subtitle1" color='#03a9f4' >
        {formData.personalData.jobTitle}
      </Typography>
     }
     {
      updateData?
       <Typography align='center' variant="body2" mb={3} >
        {updateData.personalData.email}| {formData.personalData.phoneNumber} | {formData.personalData.location}
      </Typography>:
       <Typography align='center' variant="body2" mb={3} >
        {formData.personalData.email}| {formData.personalData.phoneNumber} | {formData.personalData.location}
      </Typography>
     }
       {
        updateData?
        <Typography align='center' variant="body2" mb={3} >
        <Link href={updateData.personalData.gitHub} target="_blank">Github</Link>|
        <Link href={updateData.personalData.linkedIn }target="_blank">Linkedin</Link>|
        <Link href={updateData.personalData.portfolio} target="_blank">Portfolio</Link>
      </Typography>:
      <Typography align='center' variant="body2" mb={3} >
        <Link href={formData.personalData.gitHub} target="_blank">Github</Link>|
        <Link href={formData.personalData.linkedIn }target="_blank">Linkedin</Link>|
        <Link href={formData.personalData.portfolio} target="_blank">Portfolio</Link>
      </Typography>
       }
       <Divider>Summary</Divider>
      {
        updateData?
          <Typography>{updateData.summary}</Typography>:
            <Typography>{formData.summary}</Typography>
      }

        <Divider>Education</Divider>
       {
        updateData?
         <Typography align='center' variant="h3"  >
        {updateData.education.course}
      </Typography>:
       <Typography align='center' variant="h3"  >
        {formData.education.course}
      </Typography>
       }
       {
        updateData?<Typography align='center' variant="body2"  >
        {updateData.education.college} | {formData.education.university} | {formData.education.year}
      </Typography>:
      <Typography align='center' variant="body2"  >
        {formData.education.college} | {formData.education.university} | {formData.education.year}
      </Typography>
       }

       <Divider>Professional Experience</Divider>
       {
        updateData? <Typography align='center' variant="h3"  >
        {updateData.experience.jobRole}
      </Typography>:
       <Typography align='center' variant="h3"  >
        {formData.experience.jobRole}
      </Typography>
       }
      {
        updateData?
         <Typography align='center' variant="body2"  >
        {updateData.experience.company} | {updateData.experience.location} | {updateData.experience.duration}
      </Typography>:
       <Typography align='center' variant="body2"  >
        {formData.experience.company} | {formData.experience.location} | {formData.experience.duration}
      </Typography>
      }

      <Divider>Skills</Divider>
      <Stack direction={'row'} justifyContent={'space-evenly'} sx={{flexWrap:'wrap'}} spacing={{xs:2,sm:1}}>
        {skills.map(item=>(
          <div>
           <Button variant="contained" className='mt-3'>{item}</Button>
          </div>
        ))}
       
      
      </Stack>
        </Paper>
       
    </Box>
    </div>
  )
}

export default Preview