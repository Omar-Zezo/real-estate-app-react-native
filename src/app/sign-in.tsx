import {
  Image,
  ScrollView,
  Text,
  TouchableHighlight,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import icons from "../../constants/icons";
import images from "../../constants/images";

const SignIn = () => {
  return (
    <SafeAreaView className="bg-white">
      <ScrollView
        contentContainerClassName="pb-10"
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={images.onboarding}
          className="w-full h-[600px]"
          resizeMode="contain"
        />

        <View className="px-6">
          <Text className="text-base text-black-200 text-center tracking-[1.6px] font-rubik">
            Welcome to Real Scout
          </Text>
          <Text className="text-3xl text-center font-rubik-bold mt-4">
            Let’s get you closer to
            <Text className="text-primary-300">your ideal home</Text>
          </Text>

          <Text className="text-lg text-black-200 text-center font-rubik mt-12">
            Login to Real Scout with Google
          </Text>

          <TouchableHighlight
            onPress={() => {}}
            className="w-full mt-5 bg-white shadow-md shadow-zinc-300 py-4 rounded-full"
          >
            <View className="flex flex-row gap-x-2.5 items-center justify-center">
              <Image
                source={icons.google}
                className="size-5"
                resizeMode="contain"
              />
              <Text className="text-base text-black-300 font-medium">
                Sign Up with Google
              </Text>
            </View>
          </TouchableHighlight>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignIn;
