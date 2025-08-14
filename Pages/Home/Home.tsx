import {Button, Text } from 'react-native';
import {useNavigation} from "@react-navigation/core";

export default function Home() {


    const navegacion =useNavigation()

    function navegarListaTareas(){
        navegacion.navigate("Lista Tareas",{
            idAlumno:2,
            nombreAlumno:"Pedro"
        })
    }


    return(
        <>
            <Text>Home</Text>
            <Button title={"Ir a la lista de tareas"} onPress={navegarListaTareas}></Button>
        </>
    )
}
