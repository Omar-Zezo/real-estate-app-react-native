import { Tabs } from "expo-router";
import { Image, ImageSource, Text, View } from "react-native";
import icons from "../../../../constants/icons";

interface Props {
  title: string;
  icon: ImageSource;
  focused: boolean;
}

const TabIcon = ({ title, icon, focused }: Props) => {
  return (
    <View className="p-5 items-center">
      <Image
        source={icon}
        resizeMode="contain"
        className="size-6"
        tintColor={focused ? "#0061FF" : "#666876"}
      />
      <Text
        className={`w-full text-sm ${focused ? "text-primary-300 font-rubik-medium" : "text-black-200 font-rubik"} mt-1`}
      >
        {title}
      </Text>
    </View>
  );
};

const _layout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarItemStyle: {
          height: "100%",
          width: "100%",
          justifyContent: "center",
          alignItems: "center",
        },
        tabBarStyle: {
          backgroundColor: "white",
          position: "absolute",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          borderTopColor: "#0061FF0A",
          borderTopWidth: 1,
          height: 60,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <TabIcon title="Home" icon={icons.home} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarIcon: ({ focused }) => (
            <TabIcon title="Explore" icon={icons.search} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused }) => (
            <TabIcon title="Profile" icon={icons.person} focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
};

export default _layout;
