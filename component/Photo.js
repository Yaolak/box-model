import { Image } from "react-native";
import { myStyle } from "../style/mystyle";

const logo = require("../assets/student.png");

export default function Photo() {
  return (
    <Image source={logo} style={myStyle.image} />
  );
}