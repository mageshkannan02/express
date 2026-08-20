import { Response } from "express";
import { readData, writeData } from "../utils/file";
import { AuthRequest } from "../middleware/auth_middleware";
import {
  BadRequestError,
  NotFoundError
} from "../utils/app_error";

export const getTasks = async (
  req: AuthRequest,
  res: Response
) => {

    const data = await readData();

    const tasks = data.tasks.filter(
      (task) => !task.deleted
    );

    return res.status(200).json(tasks);

};

export const createTask = async (
  req: AuthRequest,
  res: Response
) => {

    const { name, status } = req.body;

    if (!name) {
      throw new BadRequestError("Task name required");
    }

    if (!status) {
      throw new BadRequestError("Task status required");
    }

    const data = await readData();

    const task = {
      id: crypto.randomUUID(),
      name,
      status,
      deleted: false
    };

    data.tasks.push(task);

    await writeData(data);

    return res.status(201).json({
      message: "Task created successfully",
      task
    });
};

export const updateTask = async (
  req: AuthRequest,
  res: Response
) => {

    const { id } = req.params;
    const {name, status } = req.body;

    const data = await readData();

    const task = data.tasks.find(
      (task) => task.id === id && !task.deleted
    );

    if (!task) {
      throw new NotFoundError("Task not found");
    }
    
    if (!status) {
      throw new BadRequestError("Status required");
    }
    if(name){
      task.name=name
    }
    task.status = status;

    await writeData(data);

    return res.status(200).json({
      message: "Task updated successfully",
      task
    });
};

export const deleteTask = async (
  req: AuthRequest,
  res: Response
) => {

    const { id } = req.params;

    const data = await readData();

    const task = data.tasks.find(
      (task) => task.id === id && !task.deleted
    );

    if (!task) {
      throw new NotFoundError("Task not found");
    }

    task.deleted = true;

    await writeData(data);

    return res.status(200).json({
      message: "Task deleted successfully"
    });
};