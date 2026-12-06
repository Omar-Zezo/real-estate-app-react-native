import { useMemo, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Card from "../../../../components/Home/Card";
import FeaturedCardsContainer from "../../../../components/Home/FeaturedCardsContainer";
import Header from "../../../../components/Home/Header";
import FilterTabs from "../../../../components/shared/FilterTabs";
import Search from "../../../../components/shared/Search";
import SectionTitle from "../../../../components/shared/SectionTitle";
import { cards } from "../../../../constants/data";

export default function Index() {
  const [selected, setSelected] = useState("all");

  const data = useMemo(() => {
    if (selected === "all") return cards;

    return cards.filter((card) => card.category === selected);
  }, [selected]);

  return (
    <SafeAreaView className="px-5 bg-white">
      <FlatList
        showsVerticalScrollIndicator={false}
        contentContainerClassName="gap-5 pb-24"
        data={data}
        renderItem={({ item }) => <Card item={item} />}
        keyExtractor={(item) => item.title}
        numColumns={2}
        columnWrapperClassName="gap-2"
        ListEmptyComponent={
          <Text className="text-black-100 text-sm text-center mt-4">
            No recommendations for this category
          </Text>
        }
        ListHeaderComponent={
          <>
            <Header />
            <Search />
            <FeaturedCardsContainer />
            <View className="gap-4">
              <SectionTitle title="Our Recommendations" href={"/"} />
              <FilterTabs selected={selected} setSelected={setSelected} />
            </View>
          </>
        }
      />
    </SafeAreaView>
  );
}
