import { createContext } from "react";
import type { IContext } from "../types";

export const TodosContext = createContext<IContext | null>(null)