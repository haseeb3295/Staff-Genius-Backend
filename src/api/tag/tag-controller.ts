import mongoose from "mongoose";
import Workers from "../worker/worker-model";
import Tags from "./tag-model";
import Clients from "../client/client-model";
import WorkerTag from "../models/workerTag";
const Mongoose = require("mongoose");
const ObjectId = Mongoose.Types.ObjectId;

export const createNewTag = async function (req, res) {
    try {
        const tags = req.body;
        const payload = { ...req.body };
        delete payload.qualifiedWorkers;
        const createdTag = await Tags.create(payload);
        for (let worker of tags.qualifiedWorkers) {
            const tag_id = createdTag._id
            const worker_id = worker._id;
            const newWorkerTag = new WorkerTag({ tag_id, worker_id });
            await newWorkerTag.save();
        }

        if (createdTag) {
            return res.status(200).json({
                status: 'success',
                message: 'New Tag created successfully',
                data: createdTag
            });
        } else {
            res.status().json({
                status: 'Error',
                message: 'Error in creating Tag'
            })
        }
    } catch (err) {
        if (err.name) {
            return res.status(400).json({
                status: 'error',
                message: 'Validation failed',
                errors: err.errors,
            });
        }
        throw new Error("Error creating new Tag");
    }
};

export const getAllTags = async function (req, res) {
    try {
        const tags = await Tags.find().sort({ tagName: 1 });
        await Promise.all(tags.map(async res => {
            const result = await WorkerTag.aggregate([
                {
                    $match: {
                        tag_id: res._id
                    }
                },
                {
                    $group: {
                        _id: res._id,
                        count: { $sum: 1 }
                    }
                }
            ]);
            if (result.length > 0) {
                res.workersLength = result[0].count;
            } else {
                res.workersLength = 0;
            }
            return res;
        }))
        if (tags) {

            // console.log('tags: ', tags);

            return res.status(200).json({
                status: 'success',
                message: 'get tag successfully',
                data: tags
            });
        } else {
            return res.status().json({
                status: 'error',
                message: 'getting error to fetch tag',
            });
        }
    } catch (err) {
        console.log('err: ', err);
        throw new Error("Error geting tag");

    }
}

export const getTagByTagId = async function (req, res) {
    try {
        const tag = await Tags.findById({ _id: req.params.id });

        const workerTag = await WorkerTag.find({ tag_id: req.params.id });
        let data = { tag, workerTag }
        if (tag) {

            return res.status(200).json({
                status: 'success',
                message: 'get tag by id successfully',
                data: data
            });
        } else {
            return res.status().json({
                status: 'error',
                message: 'getting error to fetch tag',
            });
        }
    } catch (err) {

    }
}
export const updateTagById = async function (req, res) {
    try {
        const tagId = req.params.id;
        const payload = { ...req.body };
        delete payload.qualifiedWorkers;

        const newQualifiedWorkers = req.body.qualifiedWorkers;
        const tag = await Tags.findByIdAndUpdate(new ObjectId(`${req.params.id}`), payload);

        const workerTag = await WorkerTag.deleteMany({ tag_id: tagId });
        for (let worker of newQualifiedWorkers) {

            const worker_id = worker._id
            const tag_id = tagId;
            const newWorkerTag = new WorkerTag({ worker_id, tag_id });
            await newWorkerTag.save();
        }

        if (tag) {

            return res.status(200).json({
                status: 'success',
                message: 'Tag updated successfully',
                data: tag
            });
        } else {
            return res.status().json({
                status: 'Error',
                message: 'Failed to update tag'
            })
        }
    } catch (err) {
        console.log('err: ', err);

    }

}


export const archivedInarchiedTag = async function (req, res) {
    try {
        const tag = await Tags.findById(req.params.id);
        if (!tag) {
            return res.status(404).json({ message: 'tag not found' });
        }

        tag.archived = !tag.archived;
        await tag.save();
        if (tag) {
            return res.status(200).json({
                status: 'success',
                message: 'successfully archive status updated',
            });
        } else {
            return res.status().json({
                status: 'failed',
                message: 'error updating archive',
            });
        }
    } catch {
        throw new Error("Error geting tag");

    }

}