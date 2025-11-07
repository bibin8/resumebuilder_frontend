import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import React from "react";
import { Link } from "react-router-dom";

function ResumeGenerator() {
  return (
    <div>
      <h1 className="text-center my-5">
        Create a job-winning Resume in minutes
      </h1>
      <Stack
        direction="row"
        spacing={2}
        className="text-center"
        sx={{ justifyContent: "space-evenly", alignItems: "center" }}
      >
        <div
          className="border p-5 rounded "
          style={{
            padding: "10px",
            marginTop: "80px",
            boxShadow: "5px 4px 5px 3px grey",
            width: "450px",
            height: "200px",
          }}
        >
          <h3>Add your information</h3>
          <h6>Add pre-written examples to each section</h6>
          <p>Step 1</p>
        </div>
        <div
          className="border p-5 rounded "
          style={{
            padding: "10px",
            marginTop: "80px",
            boxShadow: "5px 4px 5px 3px grey",
            width: "45 0px",
            height: "200px",
          }}
        >
          <h3>Download your Resume</h3>
          <h6>Download and start applying</h6>
          <p>Step 2</p>
        </div>
      </Stack>
      <div className='text-center my-5'>
        <Link to={"/form"} style={{ textDecoration: "none" }}>
        <Button sx={{backgroundColor: 'blueviolet' , color: 'white'}}>Let's Start</Button>
        </Link>
      </div>
    </div>
  );
}

export default ResumeGenerator;
