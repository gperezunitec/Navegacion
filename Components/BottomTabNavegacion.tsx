import { Text } from 'react-native';
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import AgregarTareas from "../Pages/AgregarTareas/AgregarTareas.tsx";
import ListaTareas from "../Pages/ListadoTareas/ListaTareas.tsx";
import {NavigationContainer} from "@react-navigation/native";
import Home from "../Pages/Home/Home.tsx";

export default function BottomTabNavegacion() {

    const tab =createBottomTabNavigator()

    return(
        <NavigationContainer>
            <tab.Navigator>
                <tab.Screen name={"Home"} component={Home}></tab.Screen>
                <tab.Screen name={"Agregar Tareas"} component={AgregarTareas}></tab.Screen>
                <tab.Screen name={"Lista Tareas"} component={ListaTareas}></tab.Screen>
            </tab.Navigator>
        </NavigationContainer>
    )
}
