import { View, Text, Pressable, StyleSheet } from "react-native";

type FABProps = {
  label: string;
  position?: "left" | "right";
  onPress?: () => void;
  onPressLong?: () => void;
};

export default function FAB({
  onPress,
  onPressLong,
  label,
  position = "right",
}: FABProps) {
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onPressLong}
      style={({ pressed }) => [
        styles.floatingButton,
        position === "left" ? styles.positionLeft : styles.positionRight,
        { opacity: pressed ? 0.5 : 1 },
      ]}
    >
      <Text style={{ color: "#fff", fontSize: 20 }}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  floatingButton: {
    position: "absolute",
    bottom: 20,
    backgroundColor: "#65558f",
    padding: 20,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    elevation: 3, // esto es para android
    shadowRadius: 4,
  },

  positionRight: {
    right: 20,
  },

  positionLeft: {
    left: 20,
  },
});
