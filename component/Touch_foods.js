import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { FlashList } from "@shopify/flash-list";
import { myStyle } from "../style/mystyle4"; 

export default function TouchFoods({ menuList, setMenuList }) {
 
  const deleteItem = (id) => {
    setMenuList(menuList.filter(item => item.id !== id));
  };

  const renderItem = ({ item }) => (
    <View style={myStyle.menuBlockRow}>
      <Image source={item.image} style={myStyle.menuImage} />
      <View style={myStyle.menuNameContainer}>
        <Text style={myStyle.menuText}>{item.name}</Text>
      </View>
      <TouchableOpacity
        style={myStyle.deleteButton}
        onPress={() => deleteItem(item.id)}
      >
        <Text style={myStyle.deleteButtonText}>ลบ</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <FlashList
      data={menuList}
      renderItem={renderItem}
      keyExtractor={(item) => item.id.toString()}
      estimatedItemSize={100}
    />
  );
}
