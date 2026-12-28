import express from "express";
import { getUserById, getUserData } from "./src/users/user.service.js";

const app = express();
const PORT = process.env.PORT || 8080;

app.get("/", (req, res) => {
  return res.json({
    msg: "hello from the server new ",
  });
});

app.get("/get-user", (req, res) => {
  try {
    const users = getUserData();
    return res.status(200).json({
      msg: "fetched users",
      data: users,
      success:true
    });
  } catch (error) {
    return res.status(500).json({
        msg:'failed!!!!',
        err:error
    })
  }
});

app.get("/get-user/:id", (req, res) => {
  try {
    const user = getUserById(req.params.id)
    return res.status(200).json({
      msg: "fetched user detail",
      data: user,
      success:true
    });
  } catch (error) {
    return res.status(404).json({
        msg:'failed!!!!',
        err:error.message
    })
  }
});




app.listen(PORT, "0.0.0.0", () => {
  console.log(`SERVER IS RUNNING on V2 deploy`);
});
