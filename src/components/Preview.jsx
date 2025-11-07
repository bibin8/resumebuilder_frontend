import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Paper from "@mui/material/Paper";
import Divider from "@mui/material/Divider";
import { FaGithub,FaLinkedin, FaUser, } from 'react-icons/fa';
import { Link } from "react-router-dom";
import Edit from "../pages/Edit";
import html2canvas from 'html2canvas'
import jspdf from 'jspdf'
import Swal from 'sweetalert2'
import{addHistoryAPI} from '../services/allAPIs'

function Preview({formData,isFinished}) {

  const [resumeId, setResumeId] = useState('');

  const [updatedData, setUpdatedData] = useState({});

  const [buttonStatus, setButtonStatus] = useState(false);

    console.log(formData);
    const {personalDetails, contactDetails, educationDetails, professionalDetails, skills, summary}=formData

    const handlePdfDownload = async() => {
      console.log("Download PDF clicked");
      //to get the div content as pdf
      console.log(document.getElementById("result"));
      //to create canvas from the div
      const canvas = await html2canvas(document.getElementById("result"), {scale:2})
      console.log(canvas);//it returns promise
      const imgData = canvas.toDataURL('image/png');
      console.log (imgData);
      //PDF generation using jsPDF
      const pdf = new jspdf('p', 'mm', 'a4');
      //define width and height
      const pdfwidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfwidth)/canvas.width;
      pdf.addImage (imgData, 'PNG',0,0,pdfwidth,pdfHeight);
      pdf.save('resume.pdf');

      const timezone = new Date()
      console.log(timezone);
      const formatedDate = `${timezone.toLocaleDateString()} , ${timezone.toLocaleTimeString()}`
      console.log(formatedDate);

      try {
          const response = await addHistoryAPI ({...formData,formatedDate,imgData})
          console.log(response);
          setResumeId(response.data.id)
          if(response.status==201){
            setButtonStatus(true)
            Swal.fire({
            title: 'Success',
            text: 'Resume Downloaded',
            icon: 'success',
            confirmButtonText: 'Cool'
        })
          }
        }
        catch (err) {
          console.log("Error" + err);
          Swal.fire({
            title: 'Error!',
            text: 'Do you want to continue',
            icon: 'error',
            confirmButtonText: 'Cool'
        })
        }
    }
      const handleUpdatedData=async (data)=>{
          console.log(data);
          setUpdatedData(data);
        }
        useEffect(()=>{ 
          if(updatedData){
            setUpdatedData(updatedData)
          }},[updatedData])

  return (
    <div>
      {
        <Stack direction='row' justifyContent={'space-evenly'} flexWrap={'wrap'}>
        <Button onClick={handlePdfDownload} variant="contained" >Download</Button>
        {
          buttonStatus&&<Stack direction='row' justifyContent={'space-evenly'} flexWrap={'wrap'}>
            <Edit resumeId={resumeId} onUpdate={handleUpdatedData}/>
        <Link to={'/history'}>
        <Button variant="contained" className="ms-4" >History</Button>
        </Link>
        </Stack>
        }
        </Stack>
      }
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          "& > :not(style)": {
            m: 1,
            width: "500px",
            height: "600px",
          },
        }}
      >
        <Paper id="result" elevation={3}>
          <Typography
            variant="h4"
            align="center"
            marginTop={"20px"}
            component="h2"
          >
            {updatedData && updatedData?.personalDetails?.name ?
            updatedData.personalDetails.name:personalDetails.name?
            personalDetails.name: "FullName"}
          </Typography>
          <Typography variant="body1" align="center" component="h2">
            {updatedData && updatedData?.personalDetails?.title ?
            updatedData.personalDetails.title:personalDetails.title?  
            personalDetails.title: "Designation"}
          </Typography>
          <Typography variant="body1" align="center" component="h2">
            {updatedData && updatedData?.contactDetails?.email ?
            updatedData.contactDetails.email:contactDetails.email?  
            contactDetails.email: "Email"} | 
            {updatedData && updatedData?.contactDetails?.phoneNumber ?
            updatedData.contactDetails.phoneNumber:contactDetails.phoneNumber?  
            contactDetails.phoneNumber: "Phone Number"} | 
            {updatedData && updatedData?.personalDetails?.location ?
            updatedData.personalDetails.location:personalDetails.location?  
            personalDetails.location: "Location"}
          </Typography>
          <Typography variant="body1" align="center" component="h2">
            <Link to={`${contactDetails.github}`} target='_blank'  style={{ textDecoration: "none", color:'black'}}>
             {contactDetails.github!=""?<span><FaGithub/></span>:<FaGithub/> } 
            </Link>
            <Link to={contactDetails.linkedin} target='_blank'  style={{ textDecoration: "none", color:'black'}}>
             {contactDetails.linkedin!=""? <span><FaLinkedin />  </span>:<FaLinkedin/> } 
            </Link>
            <Link to={contactDetails.portfolio} target='_blank'  style={{ textDecoration: "none", color:'black'}}>
             {contactDetails.portfolio!=""? <span><FaUser />  </span>:<FaUser/> } 
            </Link>
          </Typography>
          <Divider>Summary</Divider>
          <Typography variant="h5">
          {updatedData && updatedData?.summary ? updatedData.summary:formData.summary}
          </Typography>
          <Divider>Education</Divider>
          <Typography variant="h5" align=" center" component="h1">
             {updatedData && updatedData?.educationDetails?.course ?
             updatedData.educationDetails.course:educationDetails.course?  
             educationDetails.course:"Course"}
          </Typography>
          <Typography variant="body1" align="center" component="h2">
            {updatedData && updatedData?.educationDetails?.college ?
            updatedData.educationDetails.college:educationDetails.college?  
            educationDetails.college:"College"} |
            {updatedData && updatedData?.educationDetails?.university ?
            updatedData.educationDetails.university:educationDetails.university?  
            educationDetails.university:"University"} |
            {updatedData && updatedData?.educationDetails?.year ?
            updatedData.educationDetails.year:educationDetails.year?  
            educationDetails.year:"Year of Passout"}
          </Typography>
          <Divider>Professional Experience</Divider>
          <Typography variant="h5" align=" center" component="h2">
            {updatedData && updatedData?.professionalDetails?.jobTitle ?
            updatedData.professionalDetails.jobTitle:professionalDetails.jobTitle?  
            professionalDetails.jobTitle:"Job Title"}
          </Typography>
          <Typography variant="body1" align="center" component="h2">
            {updatedData && updatedData?.professionalDetails?.company ?
            updatedData.professionalDetails.company:professionalDetails.company?  
            professionalDetails.company:"Company"} |
            {updatedData && updatedData?.professionalDetails?.location ?
            updatedData.professionalDetails.location:professionalDetails.location?  
            professionalDetails.location:"Location"} | 
            {updatedData && updatedData?.professionalDetails?.duration ?
            updatedData.professionalDetails.duration:professionalDetails.duration?  
            professionalDetails.duration:"Duration"}
          </Typography>
          <Divider>Skills</Divider>
          <Stack
            direction="row"
            justifyContent={"space-evenly"}
            flexwrap={"wrap"}
          >
            {
            skills.length>0? skills.map((skill, index) => (
            <Button variant="contained" key={index}> {skill}</Button>
          )): "No Skills Added"
        }
          </Stack>
        </Paper>
      </Box>
    </div>
  );
}

export default Preview;
