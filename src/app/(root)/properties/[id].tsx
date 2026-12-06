import { useLocalSearchParams } from "expo-router";
import {
  Dimensions,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import icons from "../../../../constants/icons";
import images from "../../../../constants/images";

const Property = () => {
  const { id } = useLocalSearchParams();
  const windowHeight = Dimensions.get("window").height;

  return (
    <SafeAreaView>
      <ScrollView>
        <View style={{ height: windowHeight / 2 }}>
          <Image
            source={images.propertyImg}
            className="size-full absolute z-0"
            resizeMode="cover"
          />
          <Image
            source={images.whiteGradient}
            className="size-full absolute"
            resizeMode="cover"
          />

          <View className="w-full absolute top-4 py-3 px-6 flex-row justify-between items-center">
            <TouchableOpacity>
              <Image
                source={icons.backArrow}
                className="size-7"
                tintColor="#191D31"
              />
            </TouchableOpacity>
            <View className="flex-row gap-5 items-center">
              <TouchableOpacity>
                <Image
                  source={icons.heart}
                  className="size-7"
                  tintColor="#191D31"
                />
              </TouchableOpacity>
              <TouchableOpacity>
                <Image
                  source={icons.send}
                  className="size-7"
                  tintColor="#191D31"
                />
              </TouchableOpacity>
            </View>
          </View>

          <View className="flex-row items-center gap-2 absolute bottom-4 left-1/2 -translate-x-1/2">
            <View className="w-8 h-2 bg-primary-300 rounded-full" />
            <View className="size-2 bg-white rounded-full" />
            <View className="size-2 bg-white rounded-full" />
            <View className="size-2 bg-white rounded-full" />
          </View>
        </View>

        <View className="mt-6 mb-40 py-3 px-6 gap-4">
          <Text className="text-2xl font-rubik-bold">Modernica Apartment</Text>
          <View className="flex-row items-center gap-2.5">
            <View className="py-1.5 px-2.5 bg-primary-100 rounded-2xl">
              <Text className="text-primary-300 text-[10px] font-rubik-semibold">
                Apartment
              </Text>
            </View>

            <View className="flex-row gap-1.5 items-center">
              <Image source={icons.star} className="size-5" />
              <Text className="text-sm text-black-200 font-rubik-medium">
                4.8 (1,275 reviews)
              </Text>
            </View>
          </View>

          <View className="flex-row gap-6 items-center">
            <View className="flex-row gap-2 items-center">
              <View className="p-3 rounded-full bg-primary-200">
                <Image
                  source={icons.bed}
                  className="size-4"
                  tintColor="#0061FF"
                />
              </View>
              <Text className="text-sm text-black font-rubik-medium">
                8 Beds
              </Text>
            </View>

            <View className="flex-row gap-2 items-center">
              <View className="p-3 rounded-full bg-primary-200">
                <Image
                  source={icons.bath}
                  className="size-4"
                  tintColor="#0061FF"
                />
              </View>
              <Text className="text-sm text-black font-rubik-medium">
                3 bath
              </Text>
            </View>

            <View className="flex-row gap-2 items-center">
              <View className="p-3 rounded-full bg-primary-200">
                <Image
                  source={icons.area}
                  className="size-4"
                  tintColor="#0061FF"
                />
              </View>
              <Text className="text-xs text-black font-rubik-medium">
                2000 sqft
              </Text>
            </View>
          </View>
          <View className="h-0.5 my-7 bg-primary-200"></View>

          <View className="gap-4">
            <Text className="text-black text-xl font-rubik-semibold">
              Agent
            </Text>
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-5">
                <View className="size-14 rounded-full overflow-hidden">
                  <Image source={images.avatar} className="size-full" />
                </View>
                <View>
                  <Text className="text-black text-lg font-rubik-semibold">
                    Natasya Wilodra
                  </Text>
                  <Text className="text-black-200 text-sm font-rubik-medium">
                    Owner
                  </Text>
                </View>
              </View>

              <View className="flex-row items-center gap-5">
                <TouchableOpacity>
                  <Image source={icons.chat} className="size-7" />
                </TouchableOpacity>
                <TouchableOpacity>
                  <Image source={icons.phone} className="size-7" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View className="mt-7 gap-3">
            <Text className="text-xl text-black font-rubik-semibold">
              Overview
            </Text>
            <Text className="text-base text-black-200 font-rubik leading-6">
              Sleek, modern 2-bedroom apartment with open living space, high-end
              finishes, and city views. Minutes from downtown, dining, and
              transit.
            </Text>
          </View>

          <View className="mt-7 gap-5">
            <Text className="text-xl text-black font-rubik-semibold">
              Facilities
            </Text>
            <View className="flex-row flex-wrap items-center gap-y-5 gap-x-2">
              <View className="gap-2 items-center">
                <View className="p-3 bg-primary-200 rounded-full">
                  <Image source={icons.carPark} className="size-7" />
                </View>
                <Text
                  className="text-black text-sm font-rubik"
                  numberOfLines={1}
                >
                  Car Parking
                </Text>
              </View>

              <View className="gap-2 items-center">
                <View className="p-3 bg-primary-200 rounded-full">
                  <Image source={icons.swim} className="size-7" />
                </View>
                <Text
                  className="text-black text-sm font-rubik"
                  numberOfLines={1}
                >
                  Swimming...
                </Text>
              </View>

              <View className="gap-2 items-center">
                <View className="p-3 bg-primary-200 rounded-full">
                  <Image source={icons.dumbell} className="size-7" />
                </View>
                <Text
                  className="text-black text-sm font-rubik"
                  numberOfLines={1}
                >
                  Gym & Fitne..
                </Text>
              </View>

              <View className="gap-2 items-center">
                <View className="p-3 bg-primary-200 rounded-full">
                  <Image source={icons.cutlery} className="size-7" />
                </View>
                <Text
                  className="text-black text-sm font-rubik"
                  numberOfLines={1}
                >
                  Restaurant
                </Text>
              </View>

              <View className="gap-2 items-center">
                <View className="p-3 bg-primary-200 rounded-full">
                  <Image source={icons.wifi} className="size-7" />
                </View>
                <Text
                  className="text-black text-sm font-rubik"
                  numberOfLines={1}
                >
                  Wi-fi & Ne...
                </Text>
              </View>

              <View className="gap-2 items-center">
                <View className="p-3 bg-primary-200 rounded-full">
                  <Image source={icons.dog} className="size-7" />
                </View>
                <Text
                  className="text-black text-sm font-rubik"
                  numberOfLines={1}
                >
                  Pet Center
                </Text>
              </View>

              <View className="gap-2 items-center">
                <View className="p-3 bg-primary-200 rounded-full">
                  <Image source={icons.run} className="size-7" />
                </View>
                <Text
                  className="text-black text-sm font-rubik"
                  numberOfLines={1}
                >
                  Sport Center
                </Text>
              </View>

              <View className="gap-2 items-center">
                <View className="p-3 bg-primary-200 rounded-full">
                  <Image source={icons.laundry} className="size-7" />
                </View>
                <Text
                  className="text-black text-sm font-rubik"
                  numberOfLines={1}
                >
                  Laundry
                </Text>
              </View>
            </View>
          </View>

          <View className="mt-7 gap-5">
            <Text className="text-xl text-black font-rubik-semibold">
              Gallery
            </Text>

            <View className="flex-row items-center justify-between">
              <View className="w-[30%] aspect-square rounded-xl overflow-hidden">
                <Image source={images.japan} className="size-full" />
              </View>

              <View className="w-[30%] aspect-square rounded-xl overflow-hidden">
                <Image source={images.propertyImg} className="size-full" />
              </View>

              <View className="w-[30%] aspect-square rounded-xl overflow-hidden">
                <Image source={images.newYork} className="size-full" />
                <View className="size-full absolute z-1 bg-black/25 items-center justify-center">
                  <Text className="text-xl text-white font-rubik-bold">
                    20+
                  </Text>
                </View>
              </View>
            </View>
          </View>

          <View className="mt-7 gap-5">
            <Text className="text-xl text-black font-rubik-semibold">
              Location
            </Text>
            <View className="flex-row items-center gap-2">
              <Image source={icons.location} className="size-5" />
              <Text className="text-black-200 text-sm font-rubik-medium">
                Grand City St. 100, New York, United States
              </Text>
            </View>

            <View className="w-full aspect-video overflow-hidden rounded-[20px]">
              <Image source={images.map} className="size-full" />
            </View>
          </View>

          <View className="mt-7 gap-6">
            <View className="flex-row items-center justify-between gap-3">
              <View className="flex-row items-center gap-3">
                <Image source={icons.star} className="size-6" />
                <Text className="text-xl text-black font-rubik-semibold">
                  4.8 (1,275 reviews)
                </Text>
              </View>

              <TouchableOpacity>
                <Text className="text-base text-primary-300 font-rubik-semibold">
                  See All
                </Text>
              </TouchableOpacity>
            </View>

            <View className="gap-3">
              <View className="flex-row items-center gap-2.5">
                <View className="size-10 rounded-full overflow-hidden">
                  <Image source={images.avatar} className="size-full" />
                </View>
                <Text className="text-black text-base font-rubik-semibold">
                  Charolette Hanlin
                </Text>
              </View>

              <Text className="text-black-200 text-base leading-6">
                The apartment is very clean and modern. I really like the
                interior design. Looks like I'll feel at home 😍
              </Text>

              <View className="flex-row items-center justify-between">
                <View className="flex-row gap-1.5 items-center">
                  <Image
                    source={icons.heart}
                    className="size-6"
                    tintColor="#0061FF"
                  />
                  <Text className="text-black text-sm font-rubik-medium">
                    938
                  </Text>
                </View>

                <Text className="text-sm text-black-200 font-rubik-medium">
                  6 days ago
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <View className="pt-6 pb-8 px-6 mt-4 bg-white rounded-t-[36px] border border-primary-200 absolute left-0 right-0 z-10 bottom-0">
        <View className="flex-row gap-14 items-center">
          <View className="gap-1.5">
            <Text className="text-sm text-black-200 font-rubik-medium">
              Price
            </Text>
            <Text className="text-2xl text-primary-300 font-rubik-semibold">
              $17821
            </Text>
          </View>

          <TouchableOpacity className="px-4 py-3.5 flex-1 bg-primary-300 rounded-full shadow-black shadow-lg">
            <Text className="text-white text-base text-center font-rubik-semibold">
              Booking Now
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Property;
