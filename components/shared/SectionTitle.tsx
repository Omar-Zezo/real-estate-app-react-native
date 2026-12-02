import { Href, Link } from "expo-router";
import { Text, View } from "react-native";

const SectionTitle = ({ title, href }: { title: string; href?: Href }) => {
  return (
    <View className="flex-row items-center justify-between mt-5">
      <Text className="text-black text-xl font-rubik-semibold">{title}</Text>

      {href && (
        <Link href={href} asChild>
          <Text className="text-base text-primary-300 font-rubik-semibold">
            See All
          </Text>
        </Link>
      )}
    </View>
  );
};

export default SectionTitle;
