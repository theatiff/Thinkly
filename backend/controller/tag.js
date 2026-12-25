import TagModel from "../models/tagSchema.js";

const handle = (work) => async (req, res) => {
    try {
        await work(req, res);
    } catch (error) {
        console.error(error);
        res.status(400).json({ status: false, message: "Invalid or duplicate tag" });
    }
};

const addTag = handle(async (req, res) => {
    const tag = await TagModel.create({ name: req.body.name });
    res.status(201).json({ status: true, tag });
});
const getAllTag = handle(async (req, res) => {
    res.json({ status: true, tags: await TagModel.find() });
});
const editTag = handle(async (req, res) => {
    const tag = await TagModel.findByIdAndUpdate(req.params.tagId, { name: req.body.name }, { new: true, runValidators: true });
    res.status(tag ? 200 : 404).json({ status: !!tag, tag });
});
const removeTag = handle(async (req, res) => {
    const tag = await TagModel.findByIdAndDelete(req.params.tagId);
    res.status(tag ? 200 : 404).json({ status: !!tag });
});

export { addTag, removeTag, editTag, getAllTag };
