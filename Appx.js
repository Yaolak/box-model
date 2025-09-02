import { View, Text, Image} from "react-native";
import { myStyle } from "./style/mystyle";
import { myStyle1 } from "./style/mystyle1";
import { myStyle2 } from "./style/mystyle2";
import { myStyle3 } from "./style/mystyle3";
const logo = require("./assets/Logo.png");

export default function App() {
  return (
    <View style={myStyle3.container}>
    
      <Text style={myStyle1.header1}>Monster App</Text>
      <Image source={logo} style={myStyle.image} />
      <View>
        <Image
         
          style={{ width: 300, height: 300 }}
        />
      </View>
      <Text style={myStyle2.header}>เยาว์ลักษณ์ จิน๊ะหล้า</Text>
      <Text style={myStyle.header}>67319050023</Text>
     
      </View>  


  );
}
