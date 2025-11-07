import { getHistoryAPI,deleteHistoryAPI } from "../services/allAPIs";
import Swal from "sweetalert2";
import { useState, useEffect } from "react";
import Stack from "@mui/material/Stack";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardMedia from "@mui/material/CardMedia";
import Box from "@mui/material/Box";
import { MdDelete } from "react-icons/md";

function History() {
  const [historyData, setHistoryData] = useState([]);

  const handleDelete = async (id) => {
    try {
      const response = await deleteHistoryAPI(id);
      console.log(response);
      if (response.status == 200) {
        Swal.fire({
          title: "Success",
          text: "Resume Deleted",
          icon: "success",
          confirmButtonText: "Cool",
        });
        getHistory();
      }
    } catch (err) {
      console.log(err);
      Swal.fire({
        title: "Error!",
        text: "Do you want to continue",
        icon: "error",
        confirmButtonText: "Cool",
      });
    } }

  const getHistory = async () => {
    try {
      const response = await getHistoryAPI();
      console.log(response);
      setHistoryData(response.data);
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    getHistory();
  }, []);
  console.log(historyData);

  return (
    <div>
      <Stack
        direction="row"
        padding={"30px"}
        justifyContent={"space-evenly"}
        flexWrap={"wrap"}
      >
        {historyData.length > 0
          ? historyData.map((item, index) => (
              <Box>
                <Stack
                  direction="row"
                  justifyContent={"space-evenly"}
                  flexWrap={"wrap"}
                >
                  <Box>
                    <p>Downloaded at {item.formatedDate}</p>
                  </Box>
                  <Box>
                    <MdDelete onClick={()=>handleDelete(item.id)}/>
                  </Box>
                </Stack>
                <Card sx={{ width: 300, Height: 500 }} key={index}>
                  <CardActionArea>
                    <CardMedia
                      component="img"
                      height="400"
                      image={item.imgData}
                      alt="img not found"
                    />
                  </CardActionArea>
                </Card>
              </Box>
            ))
          : "No Resumes"}
      </Stack>
    </div>
  );
}
export default History;
