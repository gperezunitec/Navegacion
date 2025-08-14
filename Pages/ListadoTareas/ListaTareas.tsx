import { Text } from 'react-native';
import { useContextTarea } from '../../Provider/ProviderTarea.tsx';

export default function ListaTareas({route}) {

  const {idAlumno,nombreAlumno}=route.params
  const {tarea}=useContextTarea()

  return(
    <>
      {
        tarea.map((item)=>{
          <view key={item.id}>
            <Text>ID {item.id}</Text>
            <Text>ID {item.nombreTarea}</Text>
          </view>

        })
      }
    </>
  )
}