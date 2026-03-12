import {
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import { Settings } from "lucide-react-native";
import { FlatList, Pressable, StatusBar, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const wallpapers = [
  {
    id: "1",
    title: "Hour Tracker",
    description: "A square fills every hour of the day",
    squares: 24,
  },
  {
    id: "2",
    title: "Day Tracker",
    description: "A square fills for each day of the month",
    squares: 30,
  },
  {
    id: "3",
    title: "Week Tracker",
    description: "A square fills for each day of the week",
    squares: 7,
  },
  {
    id: "4",
    title: "Sand Clock",
    description: "Epic Sand Clock",
    squares: 7,
  },
];

function SquareGrid({ count = 120 }) {
  const squares = Array.from({ length: count });

  // random filled squares
  const activeCount = Math.floor(Math.random() * count);

  return (
    <View className="items-center justify-center">
      {/* Phone Frame */}
      <View className="relative h-[250px] w-[160px] rounded-[36px] border border-neutral-300 bg-white p-4 shadow-sm"></View>
      {/* Grid overlay */}
      <View className="absolute w-[150px] flex-row flex-wrap justify-center gap-[3px]">
        {squares.map((_, i) => (
          <View
            key={i}
            className={`h-3 w-3 rounded-sm ${
              i < activeCount ? "bg-lime-400" : "bg-neutral-200"
            }`}
          />
        ))}
      </View>
    </View>
  );
}

function WallpaperCard({ item }) {
  const Icon = item.icon;

  return (
    <Pressable className="mb-4 flex-1 rounded-2xl border border-neutral-200 bg-white p-4 shadow-lg">
      <SquareGrid count={item.squares} />

      <View className="mt-4">
        <Text className="text-lg font-semibold text-neutral-800">
          {item.title}
        </Text>

        <Text className="mt-1 text-sm text-neutral-500">
          {item.description}
        </Text>
      </View>
    </Pressable>
  );
}

export default function Index() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (!fontsLoaded) return null;

  return (
    <SafeAreaView className="flex-1 bg-lime-100">
      <StatusBar barStyle="dark-content" backgroundColor="white" />

      {/* Header */}
      <View className="border-b border-neutral-200 bg-white px-5 pb-3 pt-4 shadow-lg">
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
          <Pressable className="h-11 w-11 items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-50 shadow-lg">
            <Settings size={26} color="#262626" />
          </Pressable>
        </View>
      </View>

      <View className="px-5 pb-64">
        {/* Section title */}
        <Text className="mt-5 border-b border-neutral-500 pb-1 text-lg font-semibold text-neutral-800">
          Wallpaper Styles
        </Text>

        <View className="h-full">
          {/* Available */}
          <FlatList
            data={wallpapers}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <WallpaperCard item={item} />}
            numColumns={2}
            columnWrapperStyle={{ gap: 12 }}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingVertical: 16 }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
