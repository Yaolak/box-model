import { View, Text } from "react-native";
import { myStyle } from "./style/myStyle_Box.js";
import Student from "./component/Box_Student.js";
import { useState } from "react";
import { FlashList } from "@shopify/flash-list";

export default function App() {
  const [data, setData] = useState([
    { id: "1", name: "Sutee", age: 45 },
    { id: "2", name: "Komson", age: 40 },
    { id: "3", name: "สมโภช", age: 30 },
  ]);

  return (
    <View style={myStyle.container}>
     <FlashList
  data={data}
  keyExtractor={(item) => item.id}
  estimatedItemSize={100}
  renderItem={({ item }) => (
    <Student name={item.name} age={item.age} />
  )}
  ListHeaderComponent={
    <Student name="== รายชื่อนักเรียน ==" isHeader={true} />
  }
  ListFooterComponent={
    <Student name="Data from Sutee" isFooter={true} />
  }
/>

    </View>
  );
}
