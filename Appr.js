import React, { useState, useRef } from "react";
import { View, Text, Image, TextInput, TouchableOpacity } from "react-native";
import { FlashList } from "@shopify/flash-list";
import { myStyle_Box } from "./style/myStyle_Box";
import AddText from "./component/AddText";
export default function App() {
  const [menuList, setMenuList] = useState([
    { id: 1, name: "ข้าวมันไก่", image: require("./assets/khaomunkai.jpg") },
    { id: 2, name: "ส้มตำ", image: require("./assets/somtam.jpg") },
    { id: 3, name: "ต้มยำกุ้ง", image: require("./assets/tomyumkung.jpg") },
    { id: 4, name: "ผัดไทย", image: require("./assets/padthai.jpg") },
    { id: 5, name: "ต้มข่าไก่", image: require("./assets/tomkha.jpg") },
  ]);

  const [text, setText] = useState("");
  const flashListRef = useRef(null);

  const addMenuItem = () => {
    if (!text.trim()) return;

    const newItem = {
      id: menuList.length + 1,
      name: text,
      image: { uri: "https://via.placeholder.com/60" }, // ใช้ URL placeholder แทน default.jpg
    };

    setMenuList([...menuList, newItem]);
    setText("");

    setTimeout(() => {
      flashListRef.current?.scrollToIndex({ index: menuList.length, animated: true });
    }, 100);
  };

  const deleteItem = (id) => {
    setMenuList(menuList.filter((item) => item.id !== id));
  };

  return (
    <View style={myStyle_Box.container}>
      {/* AddText */}
      <View style={myStyle_Box.addContainer}>
        <TextInput
          style={myStyle_Box.input}
          placeholder="เพิ่มเมนูใหม่..."
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity style={myStyle_Box.addButton} onPress={addMenuItem}>
          <Text style={{ color: "#fff" }}>เพิ่ม</Text>
        </TouchableOpacity>
      </View>

 
      <FlashList
        ref={flashListRef}
        data={menuList}
        keyExtractor={(item) => item.id.toString()}
        estimatedItemSize={100}
        renderItem={({ item }) => (
          <View style={myStyle_Box.itemContainer}>
            <Image source={item.image} style={myStyle_Box.image} />
            <Text style={myStyle_Box.itemText}>{item.name}</Text>
            <TouchableOpacity
              style={myStyle_Box.deleteButton}
              onPress={() => deleteItem(item.id)}
            >
              <Text style={{ color: "#fff" }}>ลบ</Text>
            </TouchableOpacity>
          </View>
        )}
      />

  
      <View style={myStyle_Box.footer}>
        <Text style={myStyle_Box.footerText}>เยาว์ลักษณ์</Text>
      </View>
    </View>
  );
}
