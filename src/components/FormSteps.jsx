import React, { useState } from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Swal from 'sweetalert2'
import{addResumeAPI} from '../services/allAPIs'

const steps = [
  "Basic Information",
  "Contact Details",
  "Education details",
  "Work Experience",
  "Skills &Certifications",
  "Review & Submit",
];

function FormSteps({formData,setFormData,isFinished,setisFinished}) {
  console.log(formData);

  const {
    personalDetails,
    contactDetails,
    educationDetails,
    professionalDetails,
    skills,
    summary
  } = formData;

  //To hold skills from userside
  const [inputSkill, setInputSkill] = useState('');
  console.log(inputSkill);
  
  const suggestions = ["React","Angular","NodeJs","Express","MongoDB"]

  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const addSkill = (skill) => {
    console.log(skill);
    if(skills.includes(skill)){
      alert("Skill already Exist")
    }
    else{
      setFormData(data=>({...data,skills:[...data.skills,skill]}))
    }
  };

  const removeSkill=(skill)=>{
    setFormData (data=> ({...data, skills:skills.filter (item=>item!=skill)}))
}

const handleAddResume=async()=>{
  try {
    const response = await addResumeAPI (formData)
    console.log(response);
    if(response.status==201){
      Swal.fire({
      title: 'Success',
      text: 'Resume Submited',
      icon: 'success',
      confirmButtonText: 'Cool'
  })
  setisFinished(true)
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

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box>
            <h3 className="my-4">Personal Details</h3>
            <Stack spacing={2}>
              <TextField
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    personalDetails: {
                      ...formData.personalDetails,
                      name: e.target.value,
                    },
                  })
                }
                value={personalDetails.name}
                id="outlined-basic"
                label="Full Name"
                variant="outlined"
              />
              <TextField
              onChange={(e) =>
                  setFormData({
                    ...formData,
                    personalDetails: {
                      ...formData.personalDetails,
                      title: e.target.value,
                    },
                  })
                }
                value={personalDetails.title}
                id="outlined-basic"
                label="Job Title"
                variant="outlined"
              />
              <TextField
              onChange={(e) =>
                  setFormData({
                    ...formData,
                    personalDetails: {
                      ...formData.personalDetails,
                      location: e.target.value,
                    },
                  })
                }
                value={personalDetails.location}
                id="outlined-basic"
                label="Location"
                variant="outlined"
              />
            </Stack>
          </Box>
        );
      case 1:
        return (
          <Box>
            <h3 className="my-4">Contact Details</h3>
            <Stack spacing={2}>
              <TextField
              onChange={(e) =>
                  setFormData({
                    ...formData,
                    contactDetails: {
                      ...formData.contactDetails,
                      email: e.target.value,
                    },
                  })
                }
                value={contactDetails.email}
              id="outlined-basic" label="Email" variant="outlined" />
              <TextField
              onChange={(e) =>
                  setFormData({
                    ...formData,
                    contactDetails: {
                      ...formData.contactDetails,
                      phoneNumber: e.target.value,
                    },
                  })
                }
                value={contactDetails.phoneNumber}
                id="outlined-basic"
                label="Phone Number"
                variant="outlined"
              />
              <TextField
              onChange={(e) =>
                  setFormData({
                    ...formData,
                    contactDetails: {
                      ...formData.contactDetails,
                      github: e.target.value,
                    },
                  })
                }
                value={contactDetails.github}
                id="outlined-basic"
                label="Github Profile Link"
                variant="outlined"
              />
              <TextField
              onChange={(e) =>
                  setFormData({
                    ...formData,
                    contactDetails: {
                      ...formData.contactDetails,
                      linkedin: e.target.value,
                    },
                  })
                }
                value={contactDetails.linkedin}
                id="outlined-basic"
                label="LinkedIn Profile Link"
                variant="outlined"
              />
              <TextField
              onChange={(e) =>
                  setFormData({
                    ...formData,
                    contactDetails: {
                      ...formData.contactDetails,
                      portfolio: e.target.value,
                    },
                  })
                }
                value={contactDetails.portfolio}
                id="outlined-basic"
                label="Portfolio Link"
                variant="outlined"
              />
            </Stack>
          </Box>
        );
      case 2:
        return (
          <Box>
            <h3 className="my-4">Education Details</h3>
            <Stack spacing={2}>
              <TextField
              onChange={(e) =>
                  setFormData({
                    ...formData,
                    educationDetails: {
                      ...formData.educationDetails,
                      course: e.target.value,
                    },
                  })
                }
                value={educationDetails.course}
                id="outlined-basic"
                label="Course Name"
                variant="outlined"
              />
              <TextField
              onChange={(e) =>
                  setFormData({
                    ...formData,
                    educationDetails: {
                      ...formData.educationDetails,
                      college: e.target.value,
                    },
                  })
                }
                value={educationDetails.college}
                id="outlined-basic"
                label="College Name"
                variant="outlined"
              />
              <TextField
              onChange={(e) =>
                  setFormData({
                    ...formData,
                    educationDetails: {
                      ...formData.educationDetails,
                      university: e.target.value,
                    },
                  })
                }
                value={educationDetails.university}
                id="outlined-basic"
                label="University"
                variant="outlined"
              />
              <TextField
               onChange={(e) =>
                  setFormData({
                    ...formData,
                    educationDetails: {
                      ...formData.educationDetails,
                      year: e.target.value,
                    },
                  })
                }
                value={educationDetails.year}
                id="outlined-basic"
                label="Year of Passout"
                variant="outlined"
              />
            </Stack>
          </Box>
        );
      case 3:
        return (
          <Box>
            <h3 className="my-4">Professional Details</h3>
            <Stack spacing={2}>
              <TextField
              onChange={(e) =>
                  setFormData({
                    ...formData,
                    professionalDetails: {
                      ...formData.professionalDetails,
                      jobTitle: e.target.value,
                    },
                  })
                }
                value={professionalDetails.jobTitle}
                id="outlined-basic"
                label="Job or Internship"
                variant="outlined"
              />
              <TextField
              onChange={(e) =>
                  setFormData({
                    ...formData,
                    professionalDetails: {
                      ...formData.professionalDetails,
                      company: e.target.value,
                    },
                  })
                }
                value={professionalDetails.company}
                id="outlined-basic"
                label="Company Name"
                variant="outlined"
              />
              <TextField
              onChange={(e) =>
                  setFormData({
                    ...formData,
                    professionalDetails: {
                      ...formData.professionalDetails,
                      location: e.target.value,
                    },
                  })
                }
                value={professionalDetails.location}
                id="outlined-basic"
                label="Location"
                variant="outlined"
              />
              <TextField
              onChange={(e) =>
                  setFormData({
                    ...formData,
                    professionalDetails: {
                      ...formData.professionalDetails,
                      duration: e.target.value,
                    },
                  })
                }
                value={professionalDetails.duration}
                id="outlined-basic"
                label="Duration"
                variant="outlined"
              />
            </Stack>
          </Box>
        );
      case 4:
        return (
          <Box>
            <h3 className="my-4">Skills</h3>
            <Stack direction="col">
              <TextField
                onChange={(e) => setInputSkill(e.target.value.toUpperCase())}
                id="standard-basic"
                label="Add Skill"
                variant="standard"
              />
              <Button onClick={()=>addSkill(inputSkill)}>Add</Button>
            </Stack>
            <h3 className="my-4">Suggestions</h3>
            <Stack
              direction="row"
              justifyContent={"space-evenly"}
              flexwrap={"wrap"}
            >
              {
                suggestions.map(item=>(
                  <Button onClick={()=>addSkill(item)} variant="contained">{item}</Button>
                )
                )
              }
            </Stack>
            <h3 className="my-4">Added Skills</h3>
            <Stack
              direction="row"
              justifyContent={"space-evenly"}
              flexwrap={"wrap"}
            >
              {
                skills.map(item=>(
                  <Button variant="contained">{item}
                  <span onClick={()=>removeSkill(item)}
                  className= 'text-danger fs-3 fw-bolder ms-2'>X</span>
                  </Button>
                )
                )
              }
            </Stack>
          </Box>
        );
      case 5:
        return (
          <Box>
            <h3 className="my-4">Professional Summary</h3>
            <Stack spacing={2}>
              <TextField
                onChange={(e)=>setFormData({...formData,summary:e.target.value})}
                id="standard-multiline-static"
                label="Write a short summary of yourself"
                multiline
                rows={4}
                variant="standard"
              />
            </Stack>
          </Box>
        );
      default:
        return " Null";
    }
  }
  

  return (
    <Box sx={{ width: "100%", marginTop: "0px",paddingTop:"0px" }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};
          if (isStepOptional(index)) {
            labelProps.optional = (
              <Typography variant="caption">Optional</Typography>
            );
          }
          if (isStepSkipped(index)) {
            stepProps.completed = false;
          }
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Box sx={{ flex: "1 1 auto" }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          {renderStepContent(activeStep)}
          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: "1 1 auto" }} />
            {isStepOptional(activeStep) && (
              <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                Skip
              </Button>
            )}
            < >
            {activeStep === steps.length - 1?(
              <Button onClick={handleAddResume}>Finish</Button>
            ):
            (
            <Button onClick={handleNext}>Next</Button>
            )}
            </>
          </Box>
        </React.Fragment>
      )}
    </Box>
  );
}

export default FormSteps;
