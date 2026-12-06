import { ScrollView, Text, TouchableOpacity } from "react-native";
import { categories } from "../../constants/data";

interface Props {
  selected: string;
  setSelected: (category: string) => void;
}

const FilterTabs = ({ selected, setSelected }: Props) => {
  return (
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
  );
};

export default FilterTabs;
