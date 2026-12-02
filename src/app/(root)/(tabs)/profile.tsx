import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ScreenHeader from "../../../../components/shared/ScreenHeader";

export default function Profile() {
  return (
    <SafeAreaView className="flex-1 px-5 bg-white">
      <ScrollView showsHorizontalScrollIndicator={false}>
        <ScreenHeader title="Profile" />
      </ScrollView>
    </SafeAreaView>
  );
}
