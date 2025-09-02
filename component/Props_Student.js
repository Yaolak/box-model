import { Text, View } from 'react-native';

export default function Props_Student({ name, age }) {
  return (
    <View>
      <Text>
        ชื่อ : {name} อายุ : {age}
      </Text>
    </View>
  );
}