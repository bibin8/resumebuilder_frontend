import Stack from "@mui/material/Stack";
import Step from "@mui/material/Step";
import React, { useState } from "react";
import FormSteps from "../components/FormSteps";
import Preview from "../components/Preview";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Button from "@mui/material/Button";

function Form() {
  const [formData, setFormData] = useState({
    personalDetails: {
      name: "",
      title: "",
      location: "",
    },
    contactDetails: {
      email: "",
      phoneNumber: "",
      github: "",
      linkedin: "",
      portfolio: "",
    },
    educationDetails: {
      course: "",
      college: "",
      university: "",
      year: "",
    },
    professionalDetails: {
      jobTitle: "",
      company: "",
      location: "",
      duration: "",
    },
    skills: [],
    summary:""
  });

  const [isFinished,setisFinished]=useState(false)

  return (
    <div>
      <Stack
        direction="row"
        spacing={2}
        sx={{
          justifyContent: "space-evenly",
          alignItems: "center",
          padding: "0px",margin:"0px"
        }}
      >
        {
          isFinished?<div>
          <Preview formData={formData}/>
        </div>
        :<Stack
        direction="row"
        spacing={2}
        sx={{
          justifyContent: "space-evenly",
          alignItems: "center",
          padding: "50px",
        }}
      >
            <div style={{ paddingTop: '0px', paddingTop:'0px'}}>
          <FormSteps formData={formData} setFormData={setFormData}
          isFinished={isFinished} setisFinished={setisFinished}
          />
        </div>
        <div>
          <Preview formData={formData} isFinished={isFinished}/>
        </div>
        </Stack>
        }
      </Stack>
    </div>
  );
}

export default Form;
