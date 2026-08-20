import fs from "fs/promises";
import path from "path";
import { Database } from "../types";

const dataPath = path.join(process.cwd(),"src", "data", "data.json");

export const readData = async (): Promise<Database> => {
  const data = await fs.readFile(dataPath, "utf-8");

  return JSON.parse(data);
};

export const writeData = async (data: Database): Promise<void> => {
  await fs.writeFile(
    dataPath,
    JSON.stringify(data, null, 2),
    "utf-8"
  );
};  
