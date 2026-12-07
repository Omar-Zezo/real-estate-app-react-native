import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import icons from "../../constants/icons";
import { FeaturedCardItems } from "../../interfaces";

const Card = ({ item }: { item: FeaturedCardItems }) => {
  const router = useRouter();

  const handleAddToFavorite = () => {};

  return (
    <TouchableOpacity
      onPress={() => router.push(`/properties/knnk`)}
      className="w-[49%] rounded-xl"
    >
      <View className="w-full py-4 px-3 gap-3 rounded-xl border border-primary-200">
        <View className="rounded-lg overflow-hidden">
          <Image
            source={item.image}
            className="w-full h-[154px]"
            resizeMode="cover"
          />
          <View className="absolute top-2 right-2 flex-row gap-0.5 items-center min-w-10 py-0.5 px-2 bg-white rounded-full">
            <Image source={icons.star} className="size-3" />
            <Text className="text-[10px] text-primary-300 font-rubik-semibold">
              {item.rating}
            </Text>
          </View>
        </View>

        <View className="gap-1">
          <Text className="text-black text-base font-rubik-semibold">
            {item.title}
          </Text>
          <Text className="text-black-100 text-xs font-rubik">
            {item.location}
          </Text>
          <View className="flex-row justify-between items-center">
            <Text className="text-primary-300 text-base font-rubik-semibold">
              {item.price}
            </Text>
            <TouchableOpacity onPress={handleAddToFavorite} hitSlop={10}>
              <Image
                source={icons.heart}
                className="size-6"
                tintColor="#8C8E98"
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default Card;
