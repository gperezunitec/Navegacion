import {createContext} from "react";
import {Tarea} from "../Models/Tarea.ts";

export const contextTarea=createContext({
    tarea:[] as Tarea[],
    agregarTarea:(tarea:Tarea)=>{}
})