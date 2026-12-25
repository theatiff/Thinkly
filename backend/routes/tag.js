import express from 'express';
import { addTag, editTag, getAllTag, removeTag } from '../controller/tag.js';

import adminAuthentication from '../middleware/adminAuthentication.js';

const tag = express.Router();

tag.post("/", adminAuthentication, addTag);
tag.get("/", getAllTag);
tag.delete("/:tagId", adminAuthentication, removeTag);
tag.patch("/:tagId", adminAuthentication, editTag);

export default tag;