import { usePathname, useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import icons from "../../constants/icons";

const ScreenHeader = ({ title }: { title: string }) => {
  const router = useRouter();
  const path = usePathname();

  const isExplore = path === "/explore";

  return (
    <View className="flex-row justify-between items-center mt-6">
      {isExplore && (
        <TouchableOpacity
          onPress={() => router.back()}
          className="size-11 bg-primary-200 justify-center items-center rounded-full"
        >
          <Image
            source={icons.backArrow}
            className="size-6"
            tintColor="#191D31"
          />
        </TouchableOpacity>
      )}
      <Text
        className={`${isExplore ? "text-base" : "text-xl"} text-black font-rubik-medium`}
      >
        {title}
      </Text>
      <TouchableOpacity className="size-11 justify-center items-center rounded-full">
        <Image source={icons.bell} className="size-6" />
      </TouchableOpacity>
    </View>
  );
};

export default ScreenHeader;
