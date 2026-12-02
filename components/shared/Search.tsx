import { useState } from "react";
import { Image, TextInput, TouchableOpacity, View } from "react-native";
import icons from "../../constants/icons";

const Search = () => {
  const [serach, setSearch] = useState("");

  const handleSearch = (text: string) => {
    setSearch(text);
  };

  return (
    <View className="mt-4 flex-row items-center justify-between rounded-md bg-accent-100 border border-primary-100 px-3.5 py-2">
      <View className="flex-row items-center gap-4">
        <Image source={icons.search} className="size-6" />
        <TextInput
          className=":placeholder-[#8C8E98] text-sm text-black-300 font-rubik"
          placeholder="Search something"
          value={serach}
          onChangeText={handleSearch}
        />
      </View>
      <TouchableOpacity>
        <Image source={icons.filter} className="size-6" />
      </TouchableOpacity>
    </View>
  );
};

export default Search;
