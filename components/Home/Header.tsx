import { Image, Text, TouchableOpacity, View } from "react-native";
import icons from "../../constants/icons";
import images from "../../constants/images";

const Header = () => {
  return (
    <View className="flex-row justify-between items-center mt-6">
      <View className="flex-row items-center gap-2.5">
        <Image source={images.avatar} className="size-11 rounded-full" />
        <View>
          <Text className="text-sm text-black-100 font-rubik">
            Good Morning
          </Text>
          <Text className="text-base text-black font-rubik-medium">
            Adrian Hajdin
          </Text>
        </View>
      </View>
      <TouchableOpacity className="size-11 justify-center items-center rounded-full">
        <Image source={icons.bell} className="size-6" />
      </TouchableOpacity>
    </View>
  );
};

export default Header;
