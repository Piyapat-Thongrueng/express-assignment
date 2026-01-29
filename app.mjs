import express from "express";

const app = express();
const port = 4000;

app.get("/profiles", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Profiles fetched successfully",
    data: [
      {
        id: 1,
        name: "John",
        age: 20,
      },
    ],
  });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
