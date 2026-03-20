import { Pressable, StyleSheet, Text } from "react-native";

type FlatListItemProps = {
  item: {
    name: string;
  };
  isSelected: boolean;
  onPress: () => void;
};

export function FlatListItem({ item, isSelected, onPress }: FlatListItemProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.itemContainer,
        {
          backgroundColor: isSelected
            ? "#a96cc4"
            : pressed
              ? "#d19be0"
              : "#f9c2ff",
        },
      ]}
    >
      <Text style={styles.item}>{item.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    padding: 30,
    marginVertical: 20,
    height: 80,
    alignItems: "center",
    justifyContent: "center",
  },
  item: {
    padding: 10,
    fontSize: 18,
    height: 44,
  },
});