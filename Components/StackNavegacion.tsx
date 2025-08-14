import { Text } from 'react-native';
import {createStackNavigator} from "@react-navigation/stack";
import AgregarTareas from "../Pages/AgregarTareas/AgregarTareas.tsx";
import ListaTareas from "../Pages/ListadoTareas/ListaTareas.tsx";
import {NavigationContainer} from "@react-navigation/native";

export default function StackNavegacion() {


    const stack=createStackNavigator();


    return(
        <NavigationContainer>
            <stack.Navigator>
                <stack.Screen name={"Agregar Tareas"} component={AgregarTareas}></stack.Screen>
                <stack.Screen name={"Lista Tareas"} component={ListaTareas}></stack.Screen>
            </stack.Navigator>
        </NavigationContainer>

    )
}