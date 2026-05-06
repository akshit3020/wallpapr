import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowsInIcon,
  ArrowsInLineVerticalIcon,
  ArrowsOutIcon,
  ArrowUpIcon,
  CheckIcon,
} from "phosphor-react-native";
import { useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { wallpapers } from "../data/data";
//
import { useRef } from "react";
import { captureRef } from "react-native-view-shot";
import {
  scheduleWallpaperRefresh,
  setLockScreenWallpaper,
} from "../modules/WallpaperModule";

// interval map matching your data
const INTERVAL_MAP = {
  "per hour": 60,
  "per day": 1440,
};
//

const ACTIVE_COLORS = [
  { label: "Emerald", value: "#22c55e" },
  { label: "Sky", value: "#38bdf8" },
  { label: "Violet", value: "#a78bfa" },
  { label: "Amber", value: "#fbbf24" },
  { label: "Rose", value: "#fb7185" },
  { label: "White", value: "#f5f5f5" },
];

const INACTIVE_COLORS = [
  { label: "White", value: "#e5e5e5" },
  { label: "Neutral", value: "#262626" },
  { label: "Slate", value: "#334155" },
  { label: "Stone", value: "#44403c" },
];

const BG_COLORS = [
  { label: "Ivory", value: "#fafaf9" },
  { label: "Black", value: "#000000" },
  { label: "Ink", value: "#18181b" },
  { label: "Forest", value: "#052e16" },
  { label: "Navy", value: "#0f172a" },
];

function SectionLabel({ children }) {
  return (
    <Text className="mb-2 text-xs font-semibold uppercase tracking-widest text-neutral-800">
      {children}
    </Text>
  );
}

function Card({ children }) {
  return (
    <View
      className="rounded-2xl border border-neutral-200 bg-white p-4"
      style={{ elevation: 1 }}
    >
      {children}
    </View>
  );
}

function RowDivider() {
  return <View className="my-2 h-0.5 bg-neutral-100" />;
}

function ColorRow({ colors, selected, onSelect }) {
  return (
    <View className="flex-row flex-wrap gap-2">
      {colors.map((c) => (
        <TouchableOpacity
          key={c.value}
          activeOpacity={0.75}
          onPress={() => onSelect(c.value)}
          className="items-center gap-1"
        >
          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              backgroundColor: c.value,
              borderWidth: selected === c.value ? 2 : 1,
              borderColor: selected === c.value ? "#22c55e" : "#e5e5e5",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {selected === c.value && (
              <CheckIcon
                size={16}
                weight="bold"
                color={
                  c.value === "#f5f5f5" ||
                  c.value === "#e5e5e5" ||
                  c.value === "#fafaf9"
                    ? "#171717"
                    : "#fff"
                }
              />
            )}
          </View>
          <Text className="text-[10px] text-neutral-500">{c.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

function Preview({
  squares,
  totalCells,
  activeColor,
  inactiveColor,
  bgColor,
  squareSize,
  gapSize,
  gridPosition,
  roundedSquares,
  gridRef,
}) {
  const [fullscreen, setFullscreen] = useState(false);
  const activeCount = Math.floor(squares * 0.42);

  const SIZE_MAP = { S: 14, M: 20, L: 28 };
  const GAP_MAP = { S: 5, M: 8, L: 11 };
  const POS_MAP = { top: "flex-start", center: "center", bottom: "flex-end" };

  return (
    <View className="relative items-center justify-center">
      {/* Fullscreen Button */}
      <TouchableOpacity
        onPress={() => setFullscreen(true)}
        className="absolute right-0 top-0 z-10 h-11 w-11 items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-50 p-1.5"
        style={{ elevation: 0.5 }}
      >
        <ArrowsOutIcon size={20} color="#262626" />
      </TouchableOpacity>

      {/* Fullscreen Modal */}
      <Modal visible={fullscreen} animationType="fade" statusBarTranslucent>
        <SafeAreaView
          className="flex-1"
          style={{
            backgroundColor: bgColor,
            alignItems: "center",
            justifyContent: POS_MAP[gridPosition],
          }}
        >
          {/* Grid */}
          <View
            ref={gridRef}
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: GAP_MAP[gapSize],
              paddingHorizontal: 24,
              backgroundColor: bgColor, // needed for capture
            }}
          >
            {Array.from({ length: totalCells }).map((_, i) => (
              <View
                key={i}
                // className="h-5 w-5 rounded-sm"
                style={{
                  width: SIZE_MAP[squareSize],
                  height: SIZE_MAP[squareSize],
                  borderRadius: roundedSquares ? 4 : 0,
                  backgroundColor:
                    i < activeCount ? activeColor : inactiveColor,
                }}
              />
            ))}
          </View>

          {/* Close Button */}
          <TouchableOpacity
            onPress={() => setFullscreen(false)}
            className="absolute right-5 top-14 h-11 w-11 items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-50 p-1.5"
            style={{ elevation: 0.5 }}
          >
            <ArrowsInIcon size={20} color="#262626" />
          </TouchableOpacity>
        </SafeAreaView>
      </Modal>

      {/* Phone Frame */}
      <View
        className="relative h-[250px] w-[140px] rounded-[32px] bg-black p-[2px]"
        style={{ elevation: 0.5 }}
      >
        {/* Outer body */}
        <View className="flex-1 rounded-[32px] bg-neutral-800 p-[2px]">
          {/* Screen */}
          <View
            className="flex-1 overflow-hidden rounded-[32px]"
            style={{ backgroundColor: bgColor }}
          >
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

      {/* Grid Overlay */}
      <View className="absolute w-[125px] flex-row flex-wrap justify-center gap-[3px]">
        {Array.from({ length: squares }).map((_, i) => (
          <View
            key={i}
            className="h-2 w-2"
            style={{
              backgroundColor: i < activeCount ? activeColor : inactiveColor,
            }}
          />
        ))}
      </View>
    </View>
  );
}

export default function ConfigureScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const selectedItem = wallpapers.find((i) => i.id === id);

  const [activeColor, setActiveColor] = useState(ACTIVE_COLORS[0].value);
  const [inactiveColor, setInactiveColor] = useState(INACTIVE_COLORS[0].value);
  const [bgColor, setBgColor] = useState(BG_COLORS[0].value);

  const [squareSize, setSquareSize] = useState("M");
  const [gapSize, setGapSize] = useState("S");
  const [gridPosition, setGridPosition] = useState("center");
  const [roundedSquares, setRoundedSquares] = useState(true);
  // const [autoRefresh, setAutoRefresh] = useState(true);

  const gridRef = useRef(null);

  const handleApply = async () => {
    try {
      const base64 = await captureRef(gridRef, {
        format: "png",
        result: "base64",
        width: 1080,
        height: 1920,
      });
      await setLockScreenWallpaper(base64);
      const intervalMinutes = INTERVAL_MAP[selectedItem.refreshInterval];
      await scheduleWallpaperRefresh(base64, intervalMinutes);
      alert("Wallpaper applied!");
    } catch (e) {
      alert("Failed: " + e.message);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-green-50">
      <StatusBar barStyle="dark-content" backgroundColor="white" />

      {/* Header */}
      <View
        className="border-b border-neutral-200 bg-white px-5 pb-3 pt-4"
        style={{ elevation: 2 }}
      >
        <View className="relative items-center justify-center">
          <Pressable
            onPress={() => router.back()}
            className="absolute left-0 h-11 w-11 items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-50"
            style={{ elevation: 0.5 }}
          >
            <ArrowLeftIcon size={24} color="#404040" weight="regular" />
          </Pressable>

          <View className="items-center">
            <Text className="text-2xl font-extrabold tracking-tight text-neutral-800">
              {selectedItem.title}
            </Text>

            <Text className="mt-1 text-sm leading-5 text-neutral-500">
              {selectedItem.description}
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingVertical: 20,
          paddingBottom: 100,
        }}
      >
        <SectionLabel>Preview</SectionLabel>
        <Card>
          <Preview
            squares={selectedItem.squares}
            totalCells={selectedItem.totalCells}
            activeColor={activeColor}
            inactiveColor={inactiveColor}
            bgColor={bgColor}
            squareSize={squareSize}
            gapSize={gapSize}
            gridPosition={gridPosition}
            roundedSquares={roundedSquares}
            gridRef={gridRef}
          />
        </Card>
        <View className="h-5" />

        <SectionLabel>Colors</SectionLabel>
        <Card>
          <Text className="mb-2 text-sm font-semibold text-neutral-700">
            Filled squares
          </Text>
          <ColorRow
            colors={ACTIVE_COLORS}
            selected={activeColor}
            onSelect={setActiveColor}
          />

          <RowDivider />

          <Text className="mb-2 mt-1 text-sm font-semibold text-neutral-700">
            Empty squares
          </Text>
          <ColorRow
            colors={INACTIVE_COLORS}
            selected={inactiveColor}
            onSelect={setInactiveColor}
          />

          <RowDivider />

          <Text className="mb-2 mt-1 text-sm font-semibold text-neutral-700">
            Background
          </Text>
          <ColorRow
            colors={BG_COLORS}
            selected={bgColor}
            onSelect={setBgColor}
          />
        </Card>
        <View className="h-5" />

        <SectionLabel>Display</SectionLabel>
        <Card>
          <View className="my-2 flex-row items-center justify-between">
            <View>
              <Text className="text-sm font-semibold text-neutral-800">
                Square size
              </Text>
              <Text className="text-xs text-neutral-500">
                Size of each cell on the wallpaper
              </Text>
            </View>
            <View className="flex-row gap-2">
              {["S", "M", "L"].map((s) => (
                <TouchableOpacity
                  key={s}
                  onPress={() => setSquareSize(s)}
                  className={`h-8 w-8 items-center justify-center rounded-lg border ${
                    squareSize === s
                      ? "border-green-500 bg-green-50"
                      : "border-neutral-200 bg-neutral-50"
                  }`}
                >
                  <Text
                    className={`text-xs font-bold ${squareSize === s ? "text-green-600" : "text-neutral-500"}`}
                  >
                    {s}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <RowDivider />

          <View className="my-2 flex-row items-center justify-between">
            <View>
              <Text className="text-sm font-semibold text-neutral-800">
                Gap
              </Text>
              <Text className="text-xs text-neutral-500">
                Spacing between each cell
              </Text>
            </View>
            <View className="flex-row gap-2">
              {["S", "M", "L"].map((g) => (
                <TouchableOpacity
                  key={g}
                  onPress={() => setGapSize(g)}
                  className={`h-8 w-8 items-center justify-center rounded-lg border ${
                    gapSize === g
                      ? "border-green-500 bg-green-50"
                      : "border-neutral-200 bg-neutral-50"
                  }`}
                >
                  <Text
                    className={`text-xs font-bold ${gapSize === g ? "text-green-600" : "text-neutral-500"}`}
                  >
                    {g}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <RowDivider />

          <View className="my-2 flex-row items-center justify-between">
            <View>
              <Text className="text-sm font-semibold text-neutral-800">
                Position
              </Text>
              <Text className="text-xs text-neutral-500">
                Where the grid sits on screen
              </Text>
            </View>
            <View className="flex-row gap-2">
              {[
                {
                  label: "Top",
                  value: "top",
                  icon: (
                    <ArrowUpIcon
                      size={14}
                      color={gridPosition === "top" ? "#16a34a" : "#737373"}
                    />
                  ),
                },
                {
                  label: "Center",
                  value: "center",
                  icon: (
                    <ArrowsInLineVerticalIcon
                      size={14}
                      color={gridPosition === "center" ? "#16a34a" : "#737373"}
                    />
                  ),
                },
                {
                  label: "Bottom",
                  value: "bottom",
                  icon: (
                    <ArrowDownIcon
                      size={14}
                      color={gridPosition === "bottom" ? "#16a34a" : "#737373"}
                    />
                  ),
                },
              ].map((p) => (
                <TouchableOpacity
                  key={p.value}
                  onPress={() => setGridPosition(p.value)}
                  className={`h-8 w-8 items-center justify-center rounded-lg border ${
                    gridPosition === p.value
                      ? "border-green-500 bg-green-50"
                      : "border-neutral-200 bg-neutral-50"
                  }`}
                >
                  {p.icon}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <RowDivider />

          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-sm font-semibold text-neutral-800">
                Rounded squares
              </Text>
              <Text className="text-xs text-neutral-500">
                Soften the corners of each cell
              </Text>
            </View>
            <Switch
              value={roundedSquares}
              onValueChange={setRoundedSquares}
              trackColor={{ false: "#e5e5e5", true: "#86efac" }}
              thumbColor={roundedSquares ? "#22c55e" : "#a3a3a3"}
            />
          </View>

          {/* <View className="flex-row items-center justify-between py-1">
            <View>
              <Text className="text-sm font-semibold text-neutral-800">
                Auto-refresh
              </Text>
              <Text className="text-xs text-neutral-400">
                Update wallpaper automatically
              </Text>
            </View>
            <Switch
              value={autoRefresh}
              onValueChange={setAutoRefresh}
              trackColor={{ false: "#e5e5e5", true: "#86efac" }}
              thumbColor={autoRefresh ? "#22c55e" : "#a3a3a3"}
            />
          </View> */}
        </Card>
        <View className="h-5" />

        {/* About */}
        <SectionLabel>About</SectionLabel>
        <Card>
          <View className="flex-row items-center justify-between py-1">
            <Text className="text-sm text-neutral-800">Total cells</Text>
            <Text className="text-sm font-semibold text-neutral-800">
              {selectedItem.totalCells}
            </Text>
          </View>
          <RowDivider />
          <View className="flex-row items-center justify-between py-1">
            <Text className="text-sm text-neutral-800">Refresh interval</Text>
            <Text className="text-sm font-semibold text-neutral-800">
              {selectedItem.refreshInterval}
            </Text>
          </View>
        </Card>
        <View className="h-8" />

        {/* Apply */}
        <TouchableOpacity
          activeOpacity={0.85}
          // onPress={() => {
          //   const configData = {
          //     wallpaperId: selectedItem.id,
          //     title: selectedItem.title,
          //     activeColor,
          //     inactiveColor,
          //     bgColor,
          //     squareSize,
          //     gapSize,
          //     gridPosition,
          //     roundedSquares,
          //     totalCells: selectedItem.totalCells,
          //     squares: selectedItem.squares,
          //   };

          //   console.log("Selected Configuration:", configData);
          // }}
          onPress={handleApply}
          style={{
            backgroundColor: "#22c55e",
            borderRadius: 16,
            paddingVertical: 15,
            alignItems: "center",
            elevation: 6,
          }}
        >
          <Text
            style={{
              color: "#fff",
              fontSize: 16,
              fontWeight: "700",
              letterSpacing: 0.5,
            }}
          >
            Apply Wallpaper
          </Text>
        </TouchableOpacity>
      </ScrollView>
      {/* <View className="h-16 border"></View>  */}
    </SafeAreaView>
  );
}
