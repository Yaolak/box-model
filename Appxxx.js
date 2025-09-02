import { View, Text, Image,Button} from "react-native";
import { myStyle } from "./style/mystyle";
import { History } from "./page2/history.js";
const logo = require("./assets/Logo.png");

export default function App() {
  return (
    <View style={myStyle.container}>

      <Image source={logo} style={myStyle.image} />
      <View>
        <Image
         source={{uri:"https://lh3.googleusercontent.com/gps-cs-s/AC9h4nr_hgo0KbOSidRNSBDa6276N_hA2G93M9TupLTeyCTirI-b74QJOIvUdq8fUEZH--yQqEm9KZhEOG1_Mq7ZGXiuBi4rMt3DRbAZbA-4urqvnGEbKchV-5PUWPDLu5x9zVEGCkjN=s1360-w1360-h1020-rw"}}
          style={{ width: 400, height: 400 }}
        />
      </View>
      <Text style={myStyle.header}>แผนกวิชาเทคโลโนยีสารสนเทศ</Text>
       <Button title="เพิ่มเติม" color="blue" onPress={()=>{History.View}}></Button>
    </View>
   
  );
}
