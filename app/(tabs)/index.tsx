import "@/global.css";
import useTheme from "@/hooks/useTheme";
import { View } from "react-native";
import { Avatar, Button, Card, Text } from "react-native-paper";

export default function Index() {
  // const { colorScheme, toggleColorScheme } = useColorScheme();
  const { toggleDarkMode, colorScheme } = useTheme();

  return (
    <View className="m-4 flex-1 gap-4">
      <Card>
        <Card.Cover source={{ uri: "https://picsum.photos/700" }} />
        <Card.Title
          title="Card Title"
          subtitle="Card Subtitle"
          left={(props) => <Avatar.Icon icon="folder" {...props} />}
        />
        <Card.Content>
          <Text variant="bodyMedium">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Iure esse
            illum earum molestias atque libero iusto dolore voluptates quam a
            repellat, ullam placeat quisquam dignissimos magni hic eaque.
            Cupiditate, voluptatem!
          </Text>
        </Card.Content>
        <Card.Actions>
          <Button>Cancel</Button>
          <Button>Ok</Button>
        </Card.Actions>
      </Card>

      <Button icon="camera" mode="contained" onPress={toggleDarkMode}>
        {colorScheme}
      </Button>
    </View>
  );
}
