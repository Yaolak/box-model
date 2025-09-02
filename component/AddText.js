import { Button, TextInput, View } from "react-native";
import { myStyle } from "../style/myStyle_Box";

export default function AddText() {
  return (
    <View style={{ width: "80%", marginTop: 20 }}>
      <TextInput
        placeholder="ป้อนชื่อนักศึกษา"
        keyboardType="default"
        style={myStyle.input}
      />
      <TextInput
        placeholder="ป้อนเลขนักศึกษา"
        keyboardType="number-pad"
        style={myStyle.input}
      />
      <Button title="เพิ่มข้อมูล" />
    </View>
  );
}