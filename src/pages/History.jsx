import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import React, { useEffect, useState } from 'react'
import Paper from '@mui/material/Paper';
import { MdDelete } from "react-icons/md";
import Button from '@mui/material/Button';
import { deleteResumeHistoryAPI, getResumeHistoryAPI } from '../services/allAPIs';


const History = () => {
  const [history,setHistory]=useState([])
  const getHistory=async()=>{
    const result =await getResumeHistoryAPI()
    setHistory(result.data)
  }
console.log(history);
useEffect(()=>{
  getHistory()
},[])

const deleteHistory=async(id)=>{
try{
  const result= await deleteResumeHistoryAPI(id);
console.log(result);
getHistory();
}
catch(err){
  console.log(err);
  
}

}

  return (
    <div>
      <Typography align='center' variant="h3" my={3}  >
        Resume Download History
      </Typography>
      <Stack
      direction={"row"}
      useFlexGap
      sx={{
        flexWrap:'wrap',
        justifyContent:'center',
        alignItems:'center'
      }}
      >
      {
        history.length>0?
        history.map((item,index)=>(
            <Paper elevation={3} sx={{ width: 400, p: 5, m: 3 }} >
          <Button onClick={()=>deleteHistory(item.id)} sx={{float:'right'}}>
            <MdDelete color='red' fontSize={"26px"} />

          </Button>
          <Typography align='center' variant="h3" gutterBottom>
            {item.personalData.name}
          </Typography>

          <Typography align='center' variant="subtitle1" color='#03a9f4' >
            {item.personalData.jobRole}
          </Typography>
          <Typography align='center' variant="body2" mb={3} >
            {item.personalData.email} | {item.personalData.phoneNumber} | {item.personalData.location}
          </Typography>


        </Paper>
        )):"No history"
      }
      </Stack>
    </div>
  )
}

export default History