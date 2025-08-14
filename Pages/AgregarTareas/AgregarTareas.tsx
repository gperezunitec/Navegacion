import { Button, Text, TextInput } from 'react-native';
import { useEffect, useState } from 'react';
import { useContextTarea } from '../../Provider/ProviderTarea.tsx';
import { Tarea } from '../../Models/Tarea.ts';

export default function AgregarTareas() {

  const{agregarTarea,tarea}=useContextTarea()
  const [valueText, setValueText] = useState<string>('')



  function agregarListaTarea(texto:string){
      let tarea: Tarea = {
        id: Date.now(),
        nombreTarea: texto,
      }

      agregarTarea(tarea)
  }


  useEffect(() => {

  },[tarea])


    return(
        <>
            <TextInput placeholder={"Agregar nombre de tarea"}
            value={valueText}
            onChangeText={setValueText}

            ></TextInput>

          <Button title={"Agregar tarea"} onPress={()=>{agregarListaTarea(valueText)}}></Button>
        </>
    )
}