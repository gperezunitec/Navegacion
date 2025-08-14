import { Text } from 'react-native';
import { ReactNode, useContext, useState } from 'react';
import { Tarea } from '../Models/Tarea.ts';
import { contextTarea } from '../Context/ContextTarea.tsx';


interface Plantilla{
  children:ReactNode
}

export default function ProviderTarea({children}: Plantilla) {


const[tarea,settarea] = useState<Tarea[]>([]);

function agregarTarea(tarea:Tarea){
  settarea(item=>[...item, tarea]);
}


  return(
    <contextTarea.Provider value={{tarea,agregarTarea}}>
      {children}
    </contextTarea.Provider>
  )
}

export function useContextTarea(){
  return useContext(contextTarea);
}
