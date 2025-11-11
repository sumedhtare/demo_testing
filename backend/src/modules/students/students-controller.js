const asyncHandler = require("express-async-handler");
const {
  getAllStudents,
  addNewStudent,
  getStudentDetail,
  setStudentStatus,
  updateStudent,
} = require("./students-service");
const { ApiError } = require("../../utils");

const handleGetAllStudents = asyncHandler(async (req, res) => {
  const payload = req.query;
  const students = await getAllStudents(payload);

  res.status(200).json({
    success: true,
    message: "Students fetched successfully",
    students,

  });
});

const handleAddStudent = asyncHandler(async (req, res) => {
  const payload = req.body;

  if (!payload.name || !payload.email) {
    throw new ApiError(400, "Name and email are required");
  }

  const result = await addNewStudent(payload);
  res.status(201).json({
    ...result,
  });
});

const handleUpdateStudent = asyncHandler(async (req, res) => {
  const payload = { ...req.body, id: req.params.id };
    console.log("Update Payload:", payload);
  if (!payload.id) {
    throw new ApiError(400, "Student ID is required");
  }

  const result = await updateStudent(payload);
  res.status(200).json({
    ...result,
  });
});

const handleGetStudentDetail = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const student = await getStudentDetail(id);

  res.status(200).json({
    ...student,
  });
});

const handleStudentStatus = asyncHandler(async (req, res) => {
  const userId = req.params.id;
  const { reviewerId, status } = req.body;

  if (!userId || typeof status === "undefined") {
    throw new ApiError(400, "userId and status are required");
  }

  const result = await setStudentStatus({ userId, reviewerId, status });
  res.status(200).json({
    success: true,
    ...result,
  });
});

module.exports = {
  handleGetAllStudents,
  handleGetStudentDetail,
  handleAddStudent,
  handleStudentStatus,
  handleUpdateStudent,
};
