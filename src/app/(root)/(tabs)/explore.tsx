import { useMemo, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ExploreCard from "../../../../components/Explore/ExploreCard";
import FilterTabs from "../../../../components/shared/FilterTabs";
import ScreenHeader from "../../../../components/shared/ScreenHeader";
import Search from "../../../../components/shared/Search";
import { cards } from "../../../../constants/data";

export default function Explore() {
  const [selected, setSelected] = useState("all");

  const data = useMemo(() => {
    if (selected === "all") return cards;

    return cards.filter((card) => card.category === selected);
  }, [selected]);

  return (
    <SafeAreaView className="px-5 bg-white">
      <FlatList
        showsVerticalScrollIndicator={false}
        contentContainerClassName="gap-4 pb-24"
        data={data}
        renderItem={({ item }) => <ExploreCard item={item} />}
        keyExtractor={(item) => item.title}
        ListEmptyComponent={
          <Text className="text-black-100 text-sm text-center mt-4">
            No recommendations for this category
          </Text>
        }
        ListHeaderComponent={
          <>
            <ScreenHeader title="Search for Your Ideal Home" />
            <Search />
            <View className="gap-4">
              <Text className="text-black text-xl font-rubik-semibold">
                Found 182 Apartments
              </Text>
              <FilterTabs selected={selected} setSelected={setSelected} />
            </View>
          </>
        }
      />
    </SafeAreaView>
  );
}
