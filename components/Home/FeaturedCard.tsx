import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import icons from "../../constants/icons";
import images from "../../constants/images";
import { FeaturedCardItems } from "../../interfaces";

const FeaturedCard = ({ item }: { item: FeaturedCardItems }) => {
  const router = useRouter();

  const handleAddToFavorite = () => {};

  return (
    <TouchableOpacity
      onPress={() => router.push(`/properties/knnk`)}
      className="w-[250px] h-[340px] rounded-3xl overflow-hidden"
    >
      <View className="flex-1 rounded-2xl">
        <Image
          source={images.cardGradient}
          className="absolute z-0 bottom-0 size-full rounded-b-3xl"
        />
        <Image
          source={item.image}
          className="absolute z-0 size-full"
          resizeMode="cover"
        />

        <View className="flex-1 p-5">
          <View className="ml-auto flex-row gap-1 items-center py-1 px-2.5 bg-white rounded-full">
            <Image source={icons.star} className="size-5" />
            <Text className="text-xs text-primary-300 font-rubik-semibold">
              {item.rating}
            </Text>
          </View>

          <View className="mt-auto">
            <Text
              className="text-white text-xl font-rubik-bold"
              numberOfLines={1}
            >
              {item.title}
            </Text>
            <Text className="text-white text-base font-rubik">
              {item.location}
            </Text>
            <View className="flex-row justify-between items-center">
              <Text className="text-white text-xl font-rubik-bold">
                {item.price}
              </Text>

              <TouchableOpacity onPress={handleAddToFavorite} hitSlop={10}>
                <Image source={icons.heart} className="size-6" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default FeaturedCard;
