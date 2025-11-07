import Button from "@mui/material/Button";
import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import { getResumeAPI, updateResumeAPI } from "../services/allAPIs";
import Swal from "sweetalert2";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 700,
  maxHeight: "90vh",
  overflowY: "auto",
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

function Edit({ resumeId,onUpdate }) {
  console.log(resumeId);
  //To hold skills from userside
  const [inputSkill, setInputSkill] = useState("");
  console.log(inputSkill);

  const [resumeData, setResumeData] = useState({
    id: "",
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
    summary: "",
  });

  const addSkill = (skill) => {
    console.log(skill);
    if (resumeData?.skills?.includes(skill)) {
      alert("Skill already Exist");
    } else {
      setResumeData((data) => ({ ...data, skills: [...data.skills, skill] }));
    }
  };

  const removeSkill = (skill) => {
    setResumeData((data) => ({
      ...data,
      skills: data.skills.filter((item) => item != skill),
    }));
  };

  const getResumeDetailsById = async (id) => {
    try {
      console.log(id);
      const response = await getResumeAPI(id);
      console.log(response);
      setResumeData(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleUpdate = async () => {
    try {
      const response = await updateResumeAPI(resumeId, resumeData);
      console.log(response);
      if (response.status == 200) {
        Swal.fire({
          title: "Success",
          text: "Resume Updated",
          icon: "success",
          confirmButtonText: "Cool",
        });
        onUpdate(response.data);
      }
    } catch (err) {
      console.log(err);
      Swal.fire({
        title: "Error!",
        text: "Do you want to continue",
        icon: "error",
        confirmButtonText: "Cool",
      });
    }
  };

  useEffect(() => {
    getResumeDetailsById(resumeId);
  }, [resumeId]);
  console.log(resumeData);

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <div>
      <Button variant="contained" onClick={handleOpen}>
        Edit
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Update Resume Details
          </Typography>
          <Stack spacing={2}>
            <Typography id="modal-modal-title" variant="h6" component="h2">
              Personal Details
            </Typography>
            <TextField
              onChange={(e) =>
                setResumeData({
                  ...resumeData,
                  personalDetails: {
                    ...resumeData.personalDetails,
                    name: e.target.value,
                  },
                })
              }
              value={resumeData?.personalDetails?.name}
              id="outlined-basic"
              label="Full Name"
              variant="outlined"
            />
            <TextField
              onChange={(e) =>
                setResumeData({
                  ...resumeData,
                  personalDetails: {
                    ...resumeData.personalDetails,
                    title: e.target.value,
                  },
                })
              }
              value={resumeData?.personalDetails?.title}
              id="outlined-basic"
              label="Job Title"
              variant="outlined"
            />
            <TextField
              onChange={(e) =>
                setResumeData({
                  ...resumeData,
                  personalDetails: {
                    ...resumeData.personalDetails,
                    location: e.target.value,
                  },
                })
              }
              value={resumeData?.personalDetails?.location}
              id="outlined-basic"
              label="Location"
              variant="outlined"
            />
            <Typography id="modal-modal-title" variant="h6" component="h2">
              Contact Details
            </Typography>
            <TextField
              value={resumeData?.contactDetails?.email}
              onChange={(e) =>
                setResumeData({
                  ...resumeData,
                  contactDetails: {
                    ...resumeData.contactDetails,
                    email: e.target.value,
                  },
                })
              }
              id="outlined-basic"
              label="Email"
              variant="outlined"
            />
            <TextField
              onChange={(e) =>
                setResumeData({
                  ...resumeData,
                  contactDetails: {
                    ...resumeData.contactDetails,
                    phoneNumber: e.target.value,
                  },
                })
              }
              value={resumeData?.contactDetails?.phoneNumber}
              id="outlined-basic"
              label="Phone Number"
              variant="outlined"
            />
            <TextField
              onChange={(e) =>
                setResumeData({
                  ...resumeData,
                  contactDetails: {
                    ...resumeData.contactDetails,
                    github: e.target.value,
                  },
                })
              }
              value={resumeData?.contactDetails?.github}
              id="outlined-basic"
              label="Github Profile Link"
              variant="outlined"
            />
            <TextField
              onChange={(e) =>
                setResumeData({
                  ...resumeData,
                  contactDetails: {
                    ...resumeData.contactDetails,
                    linkedin: e.target.value,
                  },
                })
              }
              value={resumeData?.contactDetails?.linkedin}
              id="outlined-basic"
              label="LinkedIn Profile Link"
              variant="outlined"
            />
            <TextField
              onChange={(e) =>
                setResumeData({
                  ...resumeData,
                  contactDetails: {
                    ...resumeData.contactDetails,
                    portfolio: e.target.value,
                  },
                })
              }
              value={resumeData?.contactDetails?.portfolio}
              id="outlined-basic"
              label="Portfolio Link"
              variant="outlined"
            />
            <Typography id="modal-modal-title" variant="h6" component="h2">
              Education Details
            </Typography>
            <TextField
              onChange={(e) =>
                setResumeData({
                  ...resumeData,
                  educationDetails: {
                    ...resumeData.educationDetails,
                    course: e.target.value,
                  },
                })
              }
              value={resumeData?.educationDetails?.course}
              id="outlined-basic"
              label="Course Name"
              variant="outlined"
            />
            <TextField
              onChange={(e) =>
                setResumeData({
                  ...resumeData,
                  educationDetails: {
                    ...resumeData.educationDetails,
                    college: e.target.value,
                  },
                })
              }
              value={resumeData?.educationDetails?.college}
              id="outlined-basic"
              label="College Name"
              variant="outlined"
            />
            <TextField
              onChange={(e) =>
                setResumeData({
                  ...resumeData,
                  educationDetails: {
                    ...resumeData.educationDetails,
                    university: e.target.value,
                  },
                })
              }
              value={resumeData?.educationDetails?.university}
              id="outlined-basic"
              label="University"
              variant="outlined"
            />
            <TextField
              onChange={(e) =>
                setResumeData({
                  ...resumeData,
                  educationDetails: {
                    ...resumeData.educationDetails,
                    year: e.target.value,
                  },
                })
              }
              value={resumeData?.educationDetails?.year}
              id="outlined-basic"
              label="Year of Passout"
              variant="outlined"
            />
            <Typography id="modal-modal-title" variant="h6" component="h2">
              Professional Details
            </Typography>
            <TextField
              onChange={(e) =>
                setResumeData({
                  ...resumeData,
                  professionalDetails: {
                    ...resumeData.professionalDetails,
                    jobTitle: e.target.value,
                  },
                })
              }
              value={resumeData?.professionalDetails?.jobTitle}
              id="outlined-basic"
              label="Job or Internship"
              variant="outlined"
            />
            <TextField
              onChange={(e) =>
                setResumeData({
                  ...resumeData,
                  professionalDetails: {
                    ...resumeData.professionalDetails,
                    company: e.target.value,
                  },
                })
              }
              value={resumeData?.professionalDetails?.company}
              id="outlined-basic"
              label="Company Name"
              variant="outlined"
            />
            <TextField
              onChange={(e) =>
                setResumeData({
                  ...resumeData,
                  professionalDetails: {
                    ...resumeData.professionalDetails,
                    location: e.target.value,
                  },
                })
              }
              value={resumeData?.professionalDetails?.location}
              id="outlined-basic"
              label="Location"
              variant="outlined"
            />
            <TextField
              onChange={(e) =>
                setResumeData({
                  ...resumeData,
                  professionalDetails: {
                    ...resumeData.professionalDetails,
                    duration: e.target.value,
                  },
                })
              }
              value={resumeData?.professionalDetails?.duration}
              id="outlined-basic"
              label="Duration"
              variant="outlined"
            />
            <Typography id="modal-modal-title" variant="h6" component="h2">
              Skills
            </Typography>
            <Stack direction="row">
              <TextField
                onChange={(e) => setInputSkill(e.target.value.toUpperCase())}
                id="outlined-basic"
                label="Add Skill"
                variant="outlined"
              />
              <Button onClick={() => addSkill(inputSkill)}>Add</Button>
            </Stack>
            <Typography id="modal-modal-title" variant="h6" component="h2">
              Added Skills
            </Typography>
            {resumeData?.skills?.map((item) => (
              <Button variant="contained">
                {item}
                <span
                  onClick={() => removeSkill(item)}
                  className="text-danger fs-3 fw-bolder ms-2"
                >
                  X
                </span>
              </Button>
            ))}
            <Typography id="modal-modal-title" variant="h6" component="h2">
              Summary
            </Typography>
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, summary: e.target.value })
              }
              value={resumeData?.summary}
              id="standard-multiline-static"
              label="Summary"
              multiline
              rows={4}
              variant="standard"
            />
            <Button
              onClick={() => {
                handleUpdate();
                handleClose();
              }}
              variant="contained"
            >
              Update
            </Button>
          </Stack>
        </Box>
      </Modal>
    </div>
  );
}

export default Edit;
