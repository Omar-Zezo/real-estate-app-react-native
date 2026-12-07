import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import icons from "../../constants/icons";
import { FeaturedCardItems } from "../../interfaces";

const ExploreCard = ({ item }: { item: FeaturedCardItems }) => {
  const router = useRouter();

  const handleAddToFavorite = () => {};

  return (
    <TouchableOpacity onPress={() => router.push(`/properties/knnk`)}>
      <View className="py-3.5 px-4 rounded-3xl flex-row border border-primary-200">
        <View className="min-w-0 flex-1 flex-row items-center gap-3.5">
          <View className="size-[100px] rounded-xl overflow-hidden">
            <Image source={item.image} className="size-full absolute z-0" />
            <View className="py-1 px-1.5 bg-white rounded-full flex-row items-center absolute right-1 top-1">
              <Image source={icons.star} className="size-4" />
              <Text className="text-[8px] text-primary-300 font-rubik-semibold">
                {item.rating}
              </Text>
            </View>
          </View>

          <View className="flex-1 min-w-0 gap-2">
            <Text
              className="text-black-300 text-lg font-rubik-semibold"
              numberOfLines={2}
            >
              Lucky Lake Apartments
            </Text>
            <Text className="text-sm text-black-200 font-rubik">
              Beijing, China
            </Text>
          </View>
        </View>

        <View className="w-[65px] shrink-0 justify-between">
          <TouchableOpacity onPress={handleAddToFavorite} hitSlop={10}>
            <Image
              source={icons.heart}
              className="size-6 ml-auto"
              tintColor="#666876"
            />
          </TouchableOpacity>

          <Text className="text-primary-300 text-lg font-rubik-bold">
            {item.price}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ExploreCard;
