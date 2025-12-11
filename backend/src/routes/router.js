import express from "express";
import {
  getAllNotes,
  createANote,
  updateANote,
  deleteANote,
  getNote
} from "../controllers/notesController.js";

const route = express.Router();

route.get("/", getAllNotes);
route.get("/:id", getNote);
route.post("/", createANote);
route.put("/:id", updateANote);
route.delete("/:id", deleteANote);

export default route;
