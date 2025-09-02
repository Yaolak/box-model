import { Text, View } from 'react-native';
import { myStyle } from "../style/myStyle_Box.js";

export default function Student({ name, age, isHeader = false }) {
  return (
    <View style={isHeader ? null : myStyle.content}>
      <Text style={isHeader ? myStyle.tableHeader : myStyle.header}>
        {isHeader ? name : `ชื่อ ${name}, อายุ ${age} ปี`}
      </Text>
    </View>
  );
}
