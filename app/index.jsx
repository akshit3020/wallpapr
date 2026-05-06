import { useRouter } from "expo-router";
import { ArrowRightIcon, GearSixIcon } from "phosphor-react-native";
import {
  FlatList,
  Pressable,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { wallpapers } from "../data/data";

function SquareGrid({ count = 30 }) {
  const squares = Array.from({ length: count });

  // random filled squares
  const activeCount = Math.floor(Math.random() * count);

  return (
    <View className="items-center justify-center">
      {/* Phone Frame */}
      {/* <View className="relative h-[250px] w-[160px] rounded-[36px] border border-neutral-400 bg-white p-4 shadow-sm"></View> */}
      <View
        className="relative h-[250px] w-[140px] rounded-[32px] bg-black p-[2px]"
        style={{ elevation: 0.5 }}
      >
        {/* Outer body */}
        <View className="flex-1 rounded-[32px] bg-neutral-800 p-[2px]">
          {/* Screen */}
          <View className="flex-1 overflow-hidden rounded-[32px] bg-white">
            {/* Punch-hole camera (Android style) */}
            <View className="absolute top-1.5 z-10 h-[7px] w-[7px] self-center rounded-full bg-black" />

            {/* Subtle top speaker */}
            <View className="absolute h-[1px] w-[40px] self-center rounded-full bg-black" />
          </View>
        </View>

        {/* Side buttons */}
        <View className="absolute right-[-2px] top-[60px] h-[30px] w-[2px] rounded-full bg-neutral-700" />
        <View className="absolute right-[-2px] top-[100px] h-[20px] w-[2px] rounded-full bg-neutral-700" />
      </View>
      {/* Grid overlay */}
      <View className="absolute w-[125px] flex-row flex-wrap justify-center gap-[3px]">
        {squares.map((_, i) => (
          <View
            key={i}
            className={`h-2 w-2 rounded-sm ${
              i < activeCount ? "bg-green-500" : "bg-neutral-200"
            }`}
          />
        ))}
      </View>
    </View>
  );
}

function WallpaperCard({ item }) {
  const router = useRouter();

  return (
    <Pressable
      className="mb-4 flex-1 justify-between gap-1 rounded-2xl border border-neutral-200 bg-white p-4"
      style={{ elevation: 1 }}
    >
      <View>
        <SquareGrid count={item.squares} />

        <View className="mt-4">
          <Text className="text-lg font-semibold text-neutral-800">
            {item.title}
          </Text>

          <Text className="text-sm text-neutral-500">{item.description}</Text>
        </View>
      </View>

      <TouchableOpacity
        onPress={() =>
          router.push({
            pathname: "/configure",
            params: { id: item.id },
          })
        }
      >
        <View className="flex-row items-center justify-center gap-1">
          <Text className="text-md italic tracking-widest text-green-600 underline">
            Configure
          </Text>

          <ArrowRightIcon size={20} color="#16a34a" />
        </View>
      </TouchableOpacity>
    </Pressable>
  );
}

export default function Index() {
  return (
    <SafeAreaView className="flex-1 bg-green-50">
      <StatusBar barStyle="dark-content" backgroundColor="white" />

      {/* Header */}
      <View
        className="border-b border-neutral-200 bg-white px-5 pb-3 pt-4"
        style={{ elevation: 2 }}
      >
        <View className="flex-row items-start justify-between">
          {/* Brand + Description */}
          <View className="flex-1 pr-4">
            <Text className="text-3xl font-extrabold tracking-tight text-neutral-800">
              Wallpapr
            </Text>

            <Text className="mt-1 text-sm leading-5 text-neutral-500">
              Dynamic wallpapers that evolve with time — hours, days, and weeks.
            </Text>
          </View>

          {/* Settings Button */}
          <Pressable
            className="h-11 w-11 items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-50"
            style={{ elevation: 0.5 }}
          >
            <GearSixIcon size={24} color="#404040" weight="regular" />
          </Pressable>
        </View>
      </View>

      <View className="px-5 pb-64">
        {/* Section title */}
        <Text className="mt-5 border-b border-neutral-300 pb-1 text-lg font-semibold text-neutral-800">
          Wallpaper Styles
        </Text>

        <View className="h-full">
          <FlatList
            data={wallpapers}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <WallpaperCard item={item} />}
            numColumns={2}
            columnWrapperStyle={{ gap: 11 }}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingVertical: 16 }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
