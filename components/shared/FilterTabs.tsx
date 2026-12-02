import { Href } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { categories } from "../../constants/data";
import SectionTitle from "./SectionTitle";

interface Props {
  title: string;
  href?: Href;
  selected: string;
  setSelected: (category: string) => void;
}

const FilterTabs = ({ title, href, selected, setSelected }: Props) => {
  return (
    <View className="gap-4">
      <SectionTitle title={title} href={href} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="gap-3"
      >
        {categories.map((item) => {
          const isSelected = selected === item.category.toLowerCase();
          return (
            <TouchableOpacity
              key={item.category}
              className={`py-2 px-5 rounded-full  ${isSelected ? "bg-primary-300" : "border border-primary-200"}`}
              onPress={() => setSelected(item.category.toLowerCase())}
            >
              <Text
                className={`text-sm ${isSelected ? "text-white font-rubik-semibold" : "text-black-300 font-rubik"}`}
              >
                {item.title}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default FilterTabs;
