
import { View, Text } from "react-native";
import { myStyle } from "./style/myStyle_Box.js";
import Student from "./component/Box_Student";
import { useState } from "react";
import { FlashList } from "@shopify/flash-list";
import AddText from "./component/AddText.js"

export default function App() {
  const [data, setData] = useState([
    { id: "1", name: "Sutee", age: 45 },
    { id: "2", name: "Komson", age: 40 },
    { id: "3", name: "ชโลธร", age: 30 },
  ]);

  // ลบข้อมูล
  const deleteData = (id) => {
    setData((prev) => prev.filter((item) => item.id !== id));
  };

  // เพิ่มข้อมูลใหม่จาก AddText.js
  const addStudent = (newName, newAge) => {
    const newId = (data.length + 1).toString();
    setData([...data, { id: newId, name: newName, age: parseInt(newAge) }]);
  };

  return (
    <View style={myStyle.container}>
      <FlashList
        data={data}
        keyExtractor={(item) => item.id}
        estimatedItemSize={100}
        renderItem={({ item }) => (
          <Student
            id={item.id}
            name={item.name}
            age={item.age}
            deleteData={deleteData}
          />
        )}
        ListHeaderComponent={
          <Text style={{ textAlign: "center", fontWeight: "bold", fontSize: 18 }}>
            == รายชื่อนักเรียน ==
          </Text>
        }
        ListEmptyComponent={
          <Text style={{ alignSelf: "center", fontSize: 20 }}>--- no Data ---</Text>
        }
        ListFooterComponent={
          <Text style={{ textAlign: "center" }}>Data from Sutee</Text>
        }
      />

      
      <AddText addStudent={addStudent} />
    </View>
  );
}