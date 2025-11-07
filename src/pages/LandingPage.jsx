import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import React from "react";
import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div>
      <section className="bgimg">
        <Stack
          direction="row"
          spacing={2}
          sx={{
            justifyContent: "center",
            alignItems: "center",
            paddingTop:"150px"
          }}
        >
          <div className="textbox">
            <h1>Designed to get Hired</h1>
            <p>Your skills, your story, your next job - all in one.</p>
            <Link to={"/resumegenerator"} style={{ textDecoration: "none" }}>
            <Button>Make Your Resume</Button>
            </Link>
          </div>
        </Stack>
      </section>
      <section>

      </section>
    </div>
  );
}

export default LandingPage;
