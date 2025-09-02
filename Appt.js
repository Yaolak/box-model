import { View } from "react-native";
import { myStyle } from "./style/mystyle.js";
import Student from "./component/Props_Student.js";

export default function App() {
  return (
    <View style={myStyle.container}>
      <Student name={"Yaowaluck"} age={31}/>
      <Student name={"Chompu"} age={32}/>
      <Student name={"eiei"} age={30}/>
    </View>
  );
}