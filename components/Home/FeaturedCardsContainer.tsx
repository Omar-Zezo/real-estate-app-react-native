import { ScrollView, View } from "react-native";
import { featuredCards } from "../../constants/data";
import SectionTitle from "../shared/SectionTitle";
import FeaturedCard from "./FeaturedCard";

const FeaturedCardsContainer = () => {
  return (
    <View className="my-5 gap-3">
      <SectionTitle title="Featured" href="/" />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="gap-5"
      >
        {featuredCards.map((card) => (
          <FeaturedCard key={card.title} item={card} />
        ))}
      </ScrollView>
    </View>
  );
};

export default FeaturedCardsContainer;
